import type { ApiRespond } from "./types";

export type LyricWord = { text: string; startMs: number; endMs: number };
export type LyricLine = LyricWord & { words?: LyricWord[] };
export type Lyrics =
    | { kind: "timed"; lines: LyricLine[] }
    | { kind: "plain"; text: string }
    | { kind: "instrumental" }
    | { kind: "missing" };

type SpotifyTrack = ApiRespond["spotify"];
type TimedText = Omit<LyricWord, "endMs"> & { endMs?: number };

const cache = new Map<string, { lyrics: Lyrics; expires: number }>();
let retryAfter = 0;

export class LyricsRateLimit extends Error {
    constructor(readonly retryAt: number) {
        super("Lyrics request rate limited");
    }
}

export function lyricsQuery({ song, artist, album, timestamps: { start, end } }: SpotifyTrack) {
    const query = new URLSearchParams({ track_name: song, artist_name: artist });
    if (album) query.set("album_name", album);
    const seconds = Math.round((end - start) / 1000);
    if (seconds >= 1 && seconds <= 3600) query.set("duration", String(seconds));
    return query.toString();
}

export function getPlaybackElapsed(now: number, start: number, end: number) {
    return Math.min(Math.max(0, end - start), Math.max(0, now - start));
}

function record(value: unknown): Record<string, unknown> | undefined {
    if (value && typeof value === "object" && !Array.isArray(value)) {
        return value as Record<string, unknown>;
    }
}

function milliseconds(value: unknown): number | undefined {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : undefined;
}

function timedText(value: unknown): TimedText | undefined {
    const item = record(value);
    const startMs = milliseconds(item?.start_ms);
    const endMs = milliseconds(item?.end_ms);
    if (typeof item?.text !== "string" || startMs === undefined) return;
    if (item.end_ms !== undefined && (endMs === undefined || endMs < startMs)) return;
    return { text: item.text, startMs, endMs };
}

function withEndTimes<T extends TimedText>(entries: T[], endMs: number): (T & { endMs: number })[] {
    return entries.sort((a, b) => a.startMs - b.startMs).map((entry, index) => ({
        ...entry,
        endMs: entry.endMs ?? entries[index + 1]?.startMs ?? Math.max(endMs, entry.startMs),
    }));
}

function parseWords(value: unknown, line: LyricLine): LyricWord[] | undefined {
    if (!Array.isArray(value) || !value.length) return;
    const words = value.map(timedText);
    if (!words.every((word): word is TimedText => word !== undefined)) return;
    if (words.map(word => word.text).join("") !== line.text) return;
    const timedWords = withEndTimes(words, line.endMs);
    if (timedWords.every(word => word.startMs >= line.startMs && word.endMs <= line.endMs)) {
        return timedWords;
    }
}

function lrcLines(source: string, durationMs: number): LyricLine[] {
    const offset = Number(source.match(/^\s*\[offset:\s*([+-]?\d+)\s*\]/im)?.[1] ?? 0);
    const lines = source.split(/\r?\n/).flatMap(raw => {
        const line = raw.trim();
        const prefix = line.match(/^(?:\[\d+:\d{2}(?:[.:]\d{1,3})?\])+/)?.[0];
        if (!prefix) return [];
        const text = line.slice(prefix.length).trim();
        return Array.from(prefix.matchAll(/\[(\d+):(\d{2})(?:[.:](\d{1,3}))?\]/g), ([, min, sec, fraction]) => ({
            text,
            startMs: Math.max(0, (Number(min) * 60 + Number(sec)) * 1000 + Number((fraction ?? "").padEnd(3, "0")) - offset),
        })).filter(line => Number.isSafeInteger(line.startMs));
    });
    return withEndTimes(lines, durationMs).filter(line => line.text.length > 0);
}

export async function parseLyrics(payload: unknown, durationMs: number): Promise<Lyrics> {
    const data = record(payload);
    if (!data) throw new Error("Invalid lyrics response");
    if (data.instrumental === true) return { kind: "instrumental" };
    let lyricsfile: Record<string, unknown> | undefined;
    if (typeof data.lyricsfile === "string") {
        try {
            const { load, JSON_SCHEMA } = await import("js-yaml");
            lyricsfile = record(load(data.lyricsfile, { schema: JSON_SCHEMA }));
        } catch {
            // Legacy fields remain available if the YAML is invalid.
        }
    }
    if (Array.isArray(lyricsfile?.lines)) {
        const entries = lyricsfile.lines.flatMap((value: unknown) => {
            const entry = timedText(value);
            return entry ? [{ ...entry, rawWords: record(value)?.words }] : [];
        });
        const lines = withEndTimes(entries, durationMs)
            .filter(line => line.text.trim().length > 0)
            .map(({ rawWords, ...line }) => ({ ...line, words: parseWords(rawWords, line) }));
        if (lines.length) return { kind: "timed", lines };
    }
    if (typeof data.syncedLyrics === "string") {
        const lines = lrcLines(data.syncedLyrics, durationMs);
        if (lines.length) return { kind: "timed", lines };
    }
    const plain = [data.plainLyrics, lyricsfile?.plain].find(text => typeof text === "string" && text.trim());
    return typeof plain === "string" ? { kind: "plain", text: plain.trim() } : { kind: "missing" };
}

export type LyricRow = (LyricLine & { kind: "line" }) | { kind: "gap"; startMs: number; endMs: number };
export type LyricParticleSource = (now: number) => number;
const minimumInterludeMs = 900;

export function lyricRows(lines: LyricLine[], durationMs: number): LyricRow[] {
    const rows: LyricRow[] = [];
    let coveredUntil = 0;
    for (const line of lines) {
        if (line.startMs - coveredUntil >= minimumInterludeMs) {
            rows.push({ kind: "gap", startMs: coveredUntil, endMs: line.startMs });
        }
        const lastWordEnd = line.words?.reduce((end, word) => Math.max(end, word.endMs), line.startMs);
        const endMs = lastWordEnd !== undefined && line.endMs - lastWordEnd >= 1500 ? lastWordEnd : line.endMs;
        rows.push({ ...line, kind: "line", endMs });
        coveredUntil = Math.max(coveredUntil, endMs);
    }
    if (durationMs - coveredUntil >= minimumInterludeMs) {
        rows.push({ kind: "gap", startMs: coveredUntil, endMs: durationMs });
    }
    return rows;
}

export function lyricDisplayEnd(row: LyricRow, next?: LyricRow) {
    if (row.kind !== "line" || next?.kind !== "line") return row.endMs;
    const gap = next.startMs - row.endMs;
    return gap > 0 && gap < minimumInterludeMs ? next.startMs : row.endMs;
}

export function findLyricLine(lines: readonly { startMs: number }[], elapsedMs: number) {
    let low = 0;
    let high = lines.length;
    while (low < high) {
        const mid = Math.floor((low + high) / 2);
        if (lines[mid].startMs <= elapsedMs) low = mid + 1;
        else high = mid;
    }
    return low - 1;
}

export function lyricParticleSpeed(row: LyricRow, elapsedMs: number, nextStartMs?: number) {
    if (row.kind === "gap") return 0.66;
    const index = row.words ? findLyricLine(row.words, elapsedMs) : -1;
    const word = row.words?.[index];
    if (word) {
        const cadence = (row.words?.[index + 1]?.startMs ?? word.endMs) - word.startMs;
        const speed = Math.max(0.75, Math.min(1.95, 500 / Math.max(200, cadence)));
        const pulse = 0.55 * Math.exp(-(elapsedMs - word.startMs) / 140);
        return speed + pulse;
    }
    const lineDuration = Math.max(500, Math.min(row.endMs, nextStartMs ?? row.endMs) - row.startMs);
    return Math.max(0.85, Math.min(1.32, 3400 / lineDuration)) + 0.3 * Math.exp(-(elapsedMs - row.startMs) / 200);
}

export function readCachedLyrics(key: string): Lyrics | undefined {
    const cached = cache.get(key);
    if (!cached) return;
    cache.delete(key);
    if (Date.now() >= cached.expires) return;
    cache.set(key, cached);
    return cached.lyrics;
}

export async function fetchLyrics(key: string, query: string, signal: AbortSignal): Promise<Lyrics> {
    signal.throwIfAborted();
    const cached = readCachedLyrics(key);
    if (cached) return cached;
    if (Date.now() < retryAfter) throw new LyricsRateLimit(retryAfter);

    const response = await fetch(`https://lrclib.net/api/get?${query}`, {
        headers: { "Lrclib-Client": "lechixynext (https://lechixy.netlify.app)" },
        signal,
    });
    signal.throwIfAborted();
    if (response.status === 429) {
        const header = response.headers.get("Retry-After");
        const seconds = header !== null && /^\d+$/.test(header.trim()) ? Number(header) : NaN;
        const now = Date.now();
        const date = header && !Number.isFinite(seconds) ? Date.parse(header) : NaN;
        const deadline = Number.isFinite(seconds) ? now + seconds * 1000 : date;
        retryAfter = Math.max(retryAfter, Number.isFinite(deadline) ? deadline : now + 60_000);
        throw new LyricsRateLimit(retryAfter);
    }
    if (!response.ok && response.status !== 404) throw new Error(`Lyrics request failed (${response.status})`);

    const payload = response.status === 404 ? undefined : await response.json();
    const durationMs = Number(record(payload)?.duration ?? new URLSearchParams(query).get("duration")) * 1000;
    const lyrics: Lyrics = response.status === 404
        ? { kind: "missing" }
        : await parseLyrics(payload, durationMs || Infinity);
    signal.throwIfAborted();
    const ttl = lyrics.kind === "missing" ? 120_000 : 1_800_000;
    cache.set(key, { lyrics, expires: Date.now() + ttl });
    if (cache.size > 50) {
        const oldest = cache.keys().next().value;
        if (oldest !== undefined) cache.delete(oldest);
    }
    return lyrics;
}

/** Adds a word's leftover marks (the ", " after a bracket) to the word before, without a space in between. */
function joinMarks(text: string, marks: string) {
    return /^\s*[,.;:!?]/.test(marks) ? text.trimEnd() + marks.trimStart() : text + marks;
}

/** A line split into the lead vocal and the backing vocals that lyrics write in brackets. */
export type VocalLayers = { lead: LyricLine | null; backing: LyricLine | null };

const OPENING_BRACKETS = new Set(["(", "["]);
const CLOSING_BRACKETS = new Set([")", "]"]);

/**
 * Splits a line into its lead and backing vocals: "(Bur'dan manzara farklı) Gördün" gives the lead "Gördün"
 * and the backing "Bur'dan manzara farklı", each with its own word timing, so the two can be shown together
 * as two rows. The brackets themselves are dropped. A line with no brackets is all lead.
 */
export function splitBackingVocals(line: LyricLine): VocalLayers {
    if (!/[([]/.test(line.text)) return { lead: line, backing: null };

    let depth = 0;
    const split = (text: string) => {
        let lead = "";
        let backing = "";
        for (const char of text) {
            if (OPENING_BRACKETS.has(char)) depth++;
            else if (CLOSING_BRACKETS.has(char)) depth = Math.max(0, depth - 1);
            else if (depth > 0) backing += char;
            else lead += char;
        }
        return { lead, backing };
    };

    const leadWords: LyricWord[] = [];
    const backingWords: LyricWord[] = [];
    let leadText = "";
    let backingText = "";
    if (line.words?.length) {
        for (const word of line.words) {
            const parts = split(word.text);
            if (parts.lead.trim()) leadWords.push({ ...word, text: parts.lead });
            else if (parts.lead && leadWords.length) leadWords[leadWords.length - 1].text = joinMarks(leadWords[leadWords.length - 1].text, parts.lead);
            if (parts.backing.trim()) backingWords.push({ ...word, text: parts.backing });
            else if (parts.backing && backingWords.length) backingWords[backingWords.length - 1].text = joinMarks(backingWords[backingWords.length - 1].text, parts.backing);
        }
        leadText = leadWords.map(word => word.text).join("");
        backingText = backingWords.map(word => word.text).join("");
    } else {
        ({ lead: leadText, backing: backingText } = split(line.text));
        // Where a bracket stood, "Masumum (masumum), dışarıdan" leaves "Masumum , dışarıdan".
        const tidy = (text: string) => text.replace(/\s+(?=[,.;:!?])/g, "").replace(/\s{2,}/g, " ");
        leadText = tidy(leadText);
        backingText = tidy(backingText);
    }

    const layer = (text: string, words: LyricWord[]): LyricLine | null => {
        const trimmed = text.trim();
        if (!/[\p{L}\p{N}]/u.test(trimmed)) return null;
        if (!line.words?.length) return { text: trimmed, startMs: line.startMs, endMs: line.endMs };
        // The words keep their own times; the text is theirs joined, trimmed at the ends to match.
        const cleaned = words.map((word, index) => ({
            ...word,
            text: index === 0 ? word.text.trimStart() : index === words.length - 1 ? word.text.trimEnd() : word.text,
        }));
        if (cleaned.length === 1) cleaned[0].text = cleaned[0].text.trim();
        return {
            text: cleaned.map(word => word.text).join(""),
            startMs: cleaned[0].startMs,
            endMs: cleaned[cleaned.length - 1].endMs,
            words: cleaned,
        };
    };
    return { lead: layer(leadText, leadWords), backing: layer(backingText, backingWords) };
}
