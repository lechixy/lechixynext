import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { LyricBursts } from "utils/lyricBursts";
import { prepareLyricEmphasis } from "utils/lyricEmphasis";
import { getPlaybackElapsed, splitBackingVocals, type LyricLine, type LyricWord } from "utils/lyrics";
import type { ApiRespond } from "utils/types";
import { lineAccents, renderLyricWords, shattersLetters, themePresentation } from "./lyricWords";
import { applySweep, measureSweep, type SweepStrip } from "./lyricSweep";
import lyricStyles from "./SpotifyLyrics.module.scss";
import styles from "./TunnelLyrics.module.scss";

// 3D fly-through ("Z-space tunnel") lyrics: every word sits at a depth set by how far away its time is,
// z = (start - now) * speed. Upcoming words wait small and faint near the vanishing point, the sung word
// reaches the focus plane (z = 0) sharp and full size, and finished words keep flying past the camera,
// growing and blurring out. A starfield on a canvas shares the same projection, scale = f / (f + z).
//
// The words are DOM elements built like the list view's lines, so they keep its sung-progress gradient,
// lyric themes with their symbol animations, and the letter motion on long-held words.

type Playback = ApiRespond["spotify"]["timestamps"];
type Cue = ReturnType<typeof prepareLyricEmphasis>["cues"][number];

type TunnelUnit = {
    /** A single word, or a whole themed phrase so its effect plays as one. */
    content: ReactNode;
    themed: boolean;
    /** Sung inside brackets in the lyrics: shown smaller and dimmer, as a backing vocal. */
    backing: boolean;
    cue?: Cue;
    startMs: number;
    endMs: number;
    /** Offset from the tunnel axis, as a fraction of the stage width and height. */
    x: number;
    y: number;
    /** Each unit takes its own route: it swings in from this offset (fraction of the stage, at the far end of the
     * tunnel), and once sung it leaves drifting this way and turning this many degrees. */
    curveX: number;
    curveY: number;
    exitX: number;
    exitY: number;
    spin: number;
    /** For a backing vocal sung with a lead: the lead's index in the unit list. It is drawn glued under it. */
    partner?: number;
};

/** `tint` picks which album colour the star's streak starts from. */
type Star = { x: number; y: number; z: number; tint: number };
type Rgb = [number, number, number];

const WHITE: Rgb = [235, 240, 255];

/** Reads a CSS colour through the canvas, which normalises it to #rrggbb. */
function toRgb(context: CanvasRenderingContext2D, color: string): Rgb | null {
    if (!color) return null;
    context.fillStyle = "#000";
    context.fillStyle = color;
    const hex = /^#([0-9a-f]{6})$/i.exec(String(context.fillStyle))?.[1];
    return hex ? [0, 2, 4].map(offset => parseInt(hex.slice(offset, offset + 2), 16)) as Rgb : null;
}

const rgba = ([r, g, b]: Rgb, alpha: number) => `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
const lighten = ([r, g, b]: Rgb, amount: number): Rgb =>
    [r + (255 - r) * amount, g + (255 - g) * amount, b + (255 - b) * amount].map(Math.round) as Rgb;

const FOCAL = 520;
/** Depth travelled per millisecond of song time. */
const SPEED = 0.55;
/** How long after a unit ends its time is still written, for held letters to settle and their glow to fade. */
const SETTLE_MS = 1000;
const sweepTargets = `.${lyricStyles.word}, .${lyricStyles.accentWord}`;
const sweepLetters = `.${lyricStyles.letter}`;
const FAR_Z = 2600;
const STAR_FAR_Z = 2400;
/** How long a finished word takes to fly past and fade, in depth units. */
const FLY_PAST_Z = 300;
/** A sung word drifts this far forward at most while it is held. */
const HOLD_DRIFT_Z = 60;
/** The vanishing point sits this far above the centre (fraction of the height), so new words rise from the top. */
const HORIZON_LIFT = 0.22;
/** A backing vocal may start this long before its lead and still be sung with it. */
const EARLY_BACKING_MS = 300;
const WARP_GAP_MS = 1400;
const MINIMUM_BURST_MS = 300;

function seeded(seed: number) {
    let value = seed >>> 0;
    return () => {
        value = (value + 0x6d2b79f5) >>> 0;
        let t = value;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function smoothstep(edge0: number, edge1: number, value: number) {
    const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
}

/** Word timing for a line; without it, the line's time is shared out over its words by length. */
function timedWords(line: LyricLine, next?: LyricLine): LyricWord[] {
    if (line.words?.length) return line.words;
    const lineEnd = Math.max(line.startMs + 200, Math.min(line.endMs, next?.startMs ?? line.endMs));
    const parts = line.text.match(/\S+\s*/g) ?? [];
    const letters = parts.reduce((sum, part) => sum + part.length, 0);
    let cursor = line.startMs;
    return parts.map(part => {
        const length = (lineEnd - line.startMs) * part.length / letters;
        const word = { text: part, startMs: cursor, endMs: cursor + length };
        cursor += length;
        return word;
    });
}

/** Fast words are grouped until a unit is on screen at least this long, so quick passages don't pile up. */
const MIN_UNIT_MS = 380;
const MAX_UNIT_WORDS = 3;
const MAX_UNIT_CHARS = 14;
/** A chunk spanning less than this may grow to the larger limits below. */
const CRUSHED_SPAN_MS = 260;
/** A themed word shorter than this shows as a plain one: its effect has no time to play. */
const MIN_THEMED_MS = 250;
/** A unit shorter than this joins the one before it when it can. */
const MIN_STANDALONE_MS = 250;
const MAX_CRUSHED_WORDS = 5;
const MAX_CRUSHED_CHARS = 22;

/** Joins timing tokens into spoken words: some lyrics time syllables, which have no space between them. */
function spokenWords(tokens: LyricWord[]): LyricWord[][] {
    const groups: LyricWord[][] = [];
    let current: LyricWord[] = [];
    for (const token of tokens) {
        current.push(token);
        if (/\s$/.test(token.text)) {
            groups.push(current);
            current = [];
        }
    }
    if (current.length) groups.push(current);
    // A word with no letters or digits ("-", "—", "...", a lone quote) would fly past as a unit of its own.
    return groups.filter(group => group.some(token => SPOKEN.test(token.text)));
}

const SPOKEN = /[\p{L}\p{N}]/u;
const LEADING_MARKS = /^[\s\p{P}]+/u;
const TRAILING_MARKS = /[\s\p{P}]+$/u;
const JOINING_MARKS = /['’‘\-‐]/u;

/**
 * Drops the punctuation a word in the tunnel doesn't need: commas, dashes, dots and quotes ("Vay, vay" shows
 * as "Vay vay", "-" and "..." vanish). Kept: "?" and "!", which change how the words read; an apostrophe or
 * hyphen inside a word ("Ankara'ya", "la-la"); and marks between digits ("3,5").
 */
function withoutMarks(text: string) {
    return text.replace(/\p{P}/gu, (mark, index: number) => {
        if (mark === "?" || mark === "!") return mark;
        const before = text[index - 1] ?? "";
        const after = text[index + 1] ?? "";
        if (JOINING_MARKS.test(mark) && SPOKEN.test(before) && SPOKEN.test(after)) return mark;
        if (/\p{N}/u.test(before) && /\p{N}/u.test(after)) return mark;
        return "";
    });
}

/**
 * Cleans a unit's punctuation (see withoutMarks) and its edges. A unit stands alone in the tunnel, so the
 * comma or quote that joined it to its neighbours reads as noise: "Bir, bir," shows as "Bir bir", and
 * ", bir" or "'bir" as "bir". A closing "?" or "!" stays.
 */
function trimUnitEdges(tokens: LyricWord[]): LyricWord[] {
    const trimmed = tokens.map(token => ({ ...token, text: withoutMarks(token.text) }));
    while (trimmed.length) {
        trimmed[0].text = trimmed[0].text.replace(LEADING_MARKS, "");
        if (trimmed[0].text) break;
        trimmed.shift();
    }
    while (trimmed.length) {
        const last = trimmed[trimmed.length - 1];
        last.text = last.text.replace(TRAILING_MARKS, marks => marks.replace(/[^?!]/g, ""));
        if (last.text) break;
        trimmed.pop();
    }
    return trimmed;
}

/** How far under its lead word a backing vocal sits, and how far lower a line of only backing vocals runs. */
const BACKING_DROP = 0.17;
const BACKING_ONLY_DROP = 0.1;
/** Horizontal distance between backing units that share a lead word (fraction of the width). */
const BACKING_SPACING = 0.26;
/** A unit's own route: a swing in from a random side, and a drift and turn in a random direction on its way out. */
function route(random: () => number) {
    const inAngle = random() * Math.PI * 2;
    const inReach = 0.12 + random() * 0.3;
    const outAngle = random() * Math.PI * 2;
    const outReach = 0.08 + random() * 0.22;
    return {
        curveX: Math.cos(inAngle) * inReach,
        curveY: Math.sin(inAngle) * inReach * 0.7,
        exitX: Math.cos(outAngle) * outReach,
        exitY: Math.sin(outAngle) * outReach * 0.7,
        spin: (random() - 0.5) * 24,
    };
}

/** Backing vocals under a lead join into phrases up to this size. */
const MAX_PHRASE_WORDS = 6;
const MAX_PHRASE_CHARS = 28;

/** The time between two units: zero when they overlap. */
function timeApart(a: { startMs: number; endMs: number }, b: { startMs: number; endMs: number }) {
    return Math.max(0, a.startMs - b.endMs, b.startMs - a.endMs);
}

function tunnelUnits(lines: LyricLine[]): TunnelUnit[] {
    const units: TunnelUnit[] = [];
    // One voice of a line (the lead, or the bracketed backing vocals) as units, still without positions.
    // `phrase` keeps words together as whole phrases whatever their pace: backing vocals sung under a lead
    // show as one line under it, not as words taking turns.
    const layerUnits = (line: LyricLine, backing: boolean, phrase = false) => {
        const accents = lineAccents(line);
        const { cues, pieces } = prepareLyricEmphasis(line);
        const lineUnits: Omit<TunnelUnit, "x" | "y" | "curveX" | "curveY" | "exitX" | "exitY" | "spin">[] = [];
        let cueIndex = 0;

        const pushWords = (tokens: LyricWord[]) => {
            const trimmed = trimUnitEdges(tokens);
            const text = trimmed.map(token => token.text).join("");
            if (!SPOKEN.test(text)) return;
            lineUnits.push({
                themed: false,
                backing,
                startMs: trimmed[0].startMs,
                endMs: trimmed[trimmed.length - 1].endMs,
                content: renderLyricWords(text, trimmed, accents),
            });
        };

        // Short, quick words travel together as one phrase ("in the", "ve bir"). Plain words wait here until a themed unit or the line's end, so a short themed word
        // shown plain can still join the words around it.
        let pending: LyricWord[] = [];
        const flushPlain = () => {
            const chunks: LyricWord[][] = [];
            let chunk: LyricWord[] = [];
            let chunkWords = 0;
            for (const word of spokenWords(pending)) {
                const length = word.map(token => token.text).join("").trim().length;
                const chunkChars = chunk.map(token => token.text).join("").trim().length;
                const span = chunk.length > 0 ? chunk[chunk.length - 1].endMs - chunk[0].startMs : 0;
                const quick = chunk.length > 0 && (phrase || span < MIN_UNIT_MS);
                // Some lyrics squeeze words into a few dozen ms each (the "lay la layla lay" runs of a "la la"
                // chorus). Each would flash past alone, so such a run may join a bigger unit.
                const crushed = quick && span < CRUSHED_SPAN_MS;
                const maxWords = phrase ? MAX_PHRASE_WORDS : crushed ? MAX_CRUSHED_WORDS : MAX_UNIT_WORDS;
                const maxChars = phrase ? MAX_PHRASE_CHARS : crushed ? MAX_CRUSHED_CHARS : MAX_UNIT_CHARS;
                // A comma before a capitalised word starts a new clause ("diyen kim, "Ez geç""): don't join across it.
                const newClause = /[,;:]\s*$/.test(chunk.at(-1)?.text ?? "")
                    && /^\P{L}*\p{Lu}/u.test(word.map(token => token.text).join(""));
                if (chunk.length && (newClause
                    || !(quick && chunkWords < maxWords && chunkChars + 1 + length <= maxChars))) {
                    chunks.push(chunk);
                    chunk = [];
                    chunkWords = 0;
                }
                chunk.push(...word);
                chunkWords++;
            }
            if (chunk.length) chunks.push(chunk);
            // A word left alone and sung very briefly, as when a themed word or the line's end follows ("olur da",
            // "bende net"), goes with the words before it instead of flashing past by itself.
            const merged: LyricWord[][] = [];
            for (const current of chunks) {
                const previous = merged.at(-1);
                const span = current[current.length - 1].endMs - current[0].startMs;
                const chars = (previous ?? []).concat(current).map(token => token.text).join("").trim().length;
                if (previous && span < MIN_STANDALONE_MS && chars <= MAX_CRUSHED_CHARS) previous.push(...current);
                else merged.push(current);
            }
            merged.forEach(pushWords);
            pending = [];
        };

        for (const { words: pieceWords, emphasis } of pieces) {
            const words = emphasis && pieceWords ? trimUnitEdges(pieceWords) : pieceWords;
            // A themed word sung too briefly to show its effect travels as a plain word, so it can join its
            // neighbours instead of flashing past alone.
            const lasting = Boolean(words?.length && words[words.length - 1].endMs - words[0].startMs >= MIN_THEMED_MS);
            if (emphasis && words?.length && lasting) {
                flushPlain();
                const text = words.map(word => word.text).join("");
                lineUnits.push({
                    themed: true,
                    backing,
                    cue: cues[cueIndex++],
                    startMs: words[0].startMs,
                    endMs: words[words.length - 1].endMs,
                    content: (
                        <span className={lyricStyles.emphasis} {...themePresentation(emphasis)} data-emphasis-theme={emphasis.theme}>
                            <span className={lyricStyles.emphasisSymbols} aria-hidden="true" />
                            <span className={lyricStyles.emphasisText} data-word-timed="true">
                                {renderLyricWords(text, words, accents, shattersLetters(emphasis))}
                            </span>
                        </span>
                    ),
                });
                continue;
            }
            if (emphasis) cueIndex++;
            pending.push(...(pieceWords ?? []));
        }
        flushPlain();
        return lineUnits;
    };

    const partnerOf = new Map<TunnelUnit, TunnelUnit>();
    lines.forEach((source, lineIndex) => {
        const layers = splitBackingVocals({ ...source, words: timedWords(source, lines[lineIndex + 1]) });
        const lead = layers.lead ? layerUnits(layers.lead, false) : [];
        const backing = layers.backing ? layerUnits(layers.backing, true, lead.length > 0) : [];

        // Organic staggering: the first word of a line starts near the axis and the rest alternate sides,
        // so the words waiting behind stay readable. Lines lean above and below the axis in turn.
        const random = seeded(lineIndex * 7919 + 17);
        let side = random() < 0.5 ? -1 : 1;
        const lineY = (lineIndex % 2 ? 0.06 : -0.06) + (random() - 0.5) * 0.06;
        const placed: TunnelUnit[] = (lead.length ? lead : backing).map((unit, index) => {
            // Mostly alternating sides, but now and then two words in a row lean the same way.
            if (index > 0 && random() < 0.72) side = -side;
            const spread = index === 0 ? 0.05 : 0.07 + random() * 0.15;
            return {
                ...unit,
                x: side * spread * (0.6 + random() * 0.4),
                y: lineY + (random() - 0.5) * 0.14 + (lead.length ? 0 : BACKING_ONLY_DROP),
                ...route(random),
            };
        });

        // Backing vocals sung with a lead sit right under the lead word closest in time and stay until it is
        // sung, so the two voices are on screen together, as in "Gördün" over "Bur'dan manzara farklı".
        // Several backing units under one lead word (a themed word splits the phrase) stand side by side.
        if (lead.length) {
            const leads = [...placed];
            const partners = backing.map(unit => leads.reduce((best, candidate) =>
                timeApart(candidate, unit) < timeApart(best, unit) ? candidate : best));
            backing.forEach((unit, index) => {
                const partner = partners[index];
                const siblings = partners.filter(other => other === partner).length;
                const order = partners.slice(0, index).filter(other => other === partner).length;
                // It shares its lead's route, so the two travel together and never cross.
                const glued: TunnelUnit = {
                    ...unit,
                    endMs: Math.max(unit.endMs, partner.endMs),
                    x: partner.x + (order - (siblings - 1) / 2) * BACKING_SPACING,
                    y: partner.y + BACKING_DROP,
                    curveX: partner.curveX,
                    curveY: partner.curveY,
                    exitX: partner.exitX,
                    exitY: partner.exitY,
                    spin: partner.spin,
                };
                partnerOf.set(glued, partner);
                placed.push(glued);
            });
        }
        units.push(...placed.sort((a, b) => a.startMs - b.startMs));
    });
    const indexOf = new Map(units.map((unit, index) => [unit, index]));
    for (const [unit, partner] of partnerOf) unit.partner = indexOf.get(partner);
    return units;
}

/**
 * The lead each unit is drawn under, and when the unit leaves. A backing vocal sung after its lead is over, or well
 * before it, has no lead here: the lead would carry it away before its turn, or hold it far off while it is sung.
 * Backing vocals under one lead leave together, so none slides to the middle as another goes.
 */
function glueBacking(units: TunnelUnit[]) {
    const leads = units.map(unit => {
        const lead = unit.partner === undefined ? undefined : units[unit.partner];
        return lead && unit.startMs >= lead.startMs - EARLY_BACKING_MS && unit.startMs < lead.endMs ? unit.partner : undefined;
    });
    const lastEnd = new Map<number, number>();
    leads.forEach((lead, index) => {
        if (lead !== undefined) lastEnd.set(lead, Math.max(lastEnd.get(lead) ?? -Infinity, units[index].endMs));
    });
    const leaves = units.map((unit, index) => {
        const lead = leads[index];
        return lead === undefined ? unit.endMs : lastEnd.get(lead) ?? unit.endMs;
    });
    return { leads, leaves };
}

/** How far off a unit is at `now`; it leaves at `end`. */
function depthOf(unit: TunnelUnit, now: number, end: number) {
    if (now < unit.startMs) return (unit.startMs - now) * SPEED;
    // A backing vocal holds still under its lead instead of drifting closer, so it stays the smaller of the two
    // however long it is held.
    const held = unit.backing ? 0 : Math.min((Math.min(now, unit.endMs) - unit.startMs) * SPEED * 0.08, HOLD_DRIFT_Z);
    return -held - Math.max(0, now - end) * SPEED * 1.4;
}

/** Frames measured before judging speed, after skipping the first ones (fonts and layout settling). */
const PROBE_SKIP_FRAMES = 30;
const PROBE_FRAMES = 120;
/** Slower than about 35 fps in the typical frame, or with frequent long frames, counts as too slow. */
const SLOW_MEDIAN_MS = 1000 / 35;
const SLOW_P90_MS = 50;

/** What fills the stage behind the words: the blurred cover, pure black, or a dark wash of the album colours. */
export type TunnelBackdrop = "album" | "amoled" | "tint";

/** One step of a critically damped spring toward target, settling in roughly CAMERA_SMOOTH_MS. */
const CAMERA_SMOOTH_MS = 240;
function springTo(value: number, velocity: number, target: number, dt: number): [number, number] {
    const omega = 2 / CAMERA_SMOOTH_MS;
    const x = omega * dt;
    const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const change = value - target;
    const temp = (velocity + omega * change) * dt;
    const nextVelocity = (velocity - omega * temp) * decay;
    return [target + (change + temp) * decay, nextVelocity];
}

export function TunnelLyrics({ lines, playback, albumArt, backdrop: backdropMode = "album", onSlow }: {
    lines: LyricLine[];
    playback: Playback;
    albumArt?: string;
    backdrop?: TunnelBackdrop;
    /** Called once if the device can't keep the tunnel smooth while it is on screen. */
    onSlow?: () => void;
}) {
    const onSlowRef = useRef(onSlow);
    useEffect(() => { onSlowRef.current = onSlow; }, [onSlow]);
    const stage = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const backdrop = useRef<HTMLElement>(null);
    const showCover = backdropMode === "album" && Boolean(albumArt);
    const items = useRef<(HTMLDivElement | null)[]>([]);
    const playbackRef = useRef(playback);
    const reduceMotion = useReducedMotion();
    const units = useMemo(() => tunnelUnits(lines), [lines]);

    useEffect(() => { playbackRef.current = playback; }, [playback]);

    useEffect(() => {
        const element = canvas.current;
        const container = stage.current;
        const context = element?.getContext("2d");
        if (!element || !container || !context) return;
        const { leads, leaves } = glueBacking(units);

        let width = 0;
        let height = 0;
        let ratio = 1;
        let baseSize = 40;
        let stars: Star[] = [];
        /** Per unit: how much a long unit shrinks to fit, and its size at scale 1. */
        const fit = new Map<number, { scale: number; width: number; height: number }>();
        const random = seeded(4242);

        const spawnStar = (star: Star, far: boolean) => {
            star.x = (random() * 2 - 1) * width * 1.3;
            star.y = (random() * 2 - 1) * height * 1.3;
            star.z = far ? STAR_FAR_Z * (0.85 + random() * 0.15) : 40 + random() * STAR_FAR_Z;
            star.tint = Math.floor(random() * 3);
        };

        // The stars take the album colours the page already extracted (--home-primary/secondary/tertiary).
        let palette: Rgb[] = [WHITE, WHITE, WHITE];
        let paletteRead = -Infinity;
        let streakStops: string[][] = [];
        const readPalette = (time: number) => {
            if (time - paletteRead < 500) return;
            paletteRead = time;
            const style = getComputedStyle(container);
            palette = ["--home-primary", "--home-secondary", "--home-tertiary"]
                .map(name => toRgb(context, style.getPropertyValue(name).trim()) ?? WHITE);
            // The colour stops are built once per palette; each star sets only its own alpha per frame.
            streakStops = palette.map((color, tint) => [
                rgba(palette[(tint + 1) % 3], 0),
                rgba(color, 0.8),
                rgba(lighten(color, 0.45), 1),
            ]);
        };

        // Every unit is measured in one batch up front. Measuring a word the moment it appears forced a layout
        // in the middle of the frame's style writes, which made the animation hitch.
        const shown = new Set<number>();
        // Each unit's soft karaoke fill (see lyricSweep), measured in the same batch.
        const sweeps: SweepStrip[][] = [];
        const measureAll = () => {
            fit.clear();
            const list = items.current;
            for (const item of list) {
                if (!item) continue;
                item.style.visibility = "hidden";
                item.hidden = false;
            }
            list.forEach((item, index) => {
                if (!item) return;
                const itemWidth = item.offsetWidth;
                fit.set(index, {
                    scale: Math.min(1, (width * 0.82) / Math.max(1, itemWidth)),
                    width: itemWidth,
                    height: item.offsetHeight,
                });
                // The line, not the item, so the soft edge follows the unit's own font size.
                const line = item.firstElementChild as HTMLElement | null;
                sweeps[index] = line ? measureSweep(line, sweepTargets, sweepLetters) : [];
            });
            list.forEach((item, index) => {
                if (!item) return;
                item.style.visibility = "";
                item.hidden = !shown.has(index);
            });
        };

        /** A unit's size at scale 1; long words shrink so they still fit the stage at the focus plane. */
        const sizeOf = (index: number, item: HTMLDivElement) => {
            let size = fit.get(index);
            if (!size) {
                size = {
                    scale: Math.min(1, (width * 0.82) / Math.max(1, item.offsetWidth)),
                    width: item.offsetWidth,
                    height: item.offsetHeight,
                };
                fit.set(index, size);
            }
            return size;
        };

        const resize = () => {
            const box = container.getBoundingClientRect();
            ratio = Math.min(2, window.devicePixelRatio || 1);
            width = Math.max(1, box.width);
            height = Math.max(1, box.height);
            element.width = Math.round(width * ratio);
            element.height = Math.round(height * ratio);
            // Text grows with the stage, so full screen gets big type instead of the card's size.
            baseSize = Math.min(170, Math.max(22, Math.min(height * 0.16, width * 0.125)));
            container.style.setProperty("--tunnel-font", `${baseSize}px`);
            measureAll();
            const count = Math.round(Math.min(400, Math.max(80, (width * height) / 2600)));
            stars = Array.from({ length: count }, () => {
                const star = { x: 0, y: 0, z: 0, tint: 0 };
                spawnStar(star, false);
                return star;
            });
        };
        resize();
        void document.fonts?.ready.then(() => { if (stage.current === container) measureAll(); });
        const observer = new ResizeObserver(resize);
        observer.observe(container);

        // Draw only while the stage is on screen; off screen the loop stops.
        let onScreen = true;
        const visibility = new IntersectionObserver(([entry]) => {
            const was = onScreen;
            onScreen = entry.isIntersecting;
            if (onScreen && !was) {
                last = performance.now();
                frame = window.requestAnimationFrame(draw);
            }
        });
        visibility.observe(container);

        // Speed probe: frame times while the tunnel is actually being shown.
        const probe: number[] = [];
        let probed = 0;
        const measure = (gap: number) => {
            if (!onSlowRef.current || probe.length >= PROBE_FRAMES || document.visibilityState !== "visible") return;
            if (++probed <= PROBE_SKIP_FRAMES || gap > 250) return; // A long gap is a pause (tab switch), not a slow frame.
            probe.push(gap);
            if (probe.length < PROBE_FRAMES) return;
            const sorted = [...probe].sort((a, b) => a - b);
            const median = sorted[Math.floor(sorted.length / 2)];
            const p90 = sorted[Math.floor(sorted.length * 0.9)];
            if (median > SLOW_MEDIAN_MS || p90 > SLOW_P90_MS) onSlowRef.current?.();
        };

        let camX = 0;
        let camY = 0;
        let camVX = 0;
        let camVY = 0;
        let warp = 0;
        let starSpeed = 1;
        let backdropBlur = -1;
        let last = performance.now();
        let frame = 0;
        const visible = new Set<number>();
        const writtenStyles: { filter: string; zIndex: string; sung: boolean; phase: number }[] = [];
        type Box = { x: number; y: number; width: number; height: number };
        type Placement = {
            index: number; item: HTMLDivElement; unit: TunnelUnit; box: Box; z: number;
            scale: number; turn: number; alpha: number;
            /** For a backing vocal sung with a lead: the lead's box, going where it goes until this unit is over. */
            above?: Box;
        };
        /** A lead and the backing vocals sung with it, or what is on screen of them; `index` is the lead's. */
        type Group = { index: number; all: Placement[]; box: Box; solid: boolean };
        const placements: Placement[] = [];
        const placing: Placement[] = [];
        const groups = new Map<number, Group>();
        const ordered: Group[] = [];
        const taken: Box[] = [];
        /** Per group: how visible it is now, eased so a word fades smoothly as it passes behind another. */
        const clearOf = new Map<number, number>();
        const union = (boxes: Box[]): Box => {
            let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
            for (const box of boxes) {
                left = Math.min(left, box.x - box.width / 2);
                right = Math.max(right, box.x + box.width / 2);
                top = Math.min(top, box.y - box.height / 2);
                bottom = Math.max(bottom, box.y + box.height / 2);
            }
            return { x: (left + right) / 2, y: (top + bottom) / 2, width: right - left, height: bottom - top };
        };

        // Lays out one frame's words: glues each backing vocal under its lead, then moves words off each other.
        const settle = (dt: number, active: number, now: number) => {
            // 1. A backing vocal sung with a lead sits right under the lead as drawn, at the lead's depth, so the
            // two can never overlap however the lead moves. Several under one lead stand side by side.
            groups.clear();
            for (const placement of placing) {
                const index = leads[placement.index] ?? placement.index;
                const group = groups.get(index) ?? { index, all: [], box: placement.box, solid: false };
                groups.set(index, group);
                group.all.push(placement);
            }
            for (const group of groups.values()) {
                const members = group.all.filter(placement => placement.above);
                const lead = members[0]?.above;
                if (lead) {
                    const spacing = lead.height * 0.25;
                    const total = members.reduce((sum, member) => sum + member.box.width, 0) + spacing * (members.length - 1);
                    const tallest = Math.max(...members.map(member => member.box.height));
                    let left = lead.x - total / 2;
                    for (const member of members) {
                        member.box.x = left + member.box.width / 2;
                        member.box.y = lead.y + lead.height / 2 + lead.height * 0.1 + tallest / 2;
                        left += member.box.width + spacing;
                    }
                }
                group.box = group.all.length > 1 ? union(group.all.map(placement => placement.box)) : group.all[0].box;
                // Sung, held or flying out: what words on their way in must keep clear of.
                group.solid = group.all.some(placement => placement.z <= 0 && placement.alpha > 0.15);
            }

            // 2. Words never move out of each other's way: a word keeps its own path, and where it passes behind a
            // more prominent one it dims by how much of it is covered (to a quarter at most, as the tunnel always
            // did), so the one in front reads clearly while the one behind still shows through. Most
            // prominent first: the sung group, groups being sung now, departing ones (newest first), then
            // incoming ones (nearest first). The order is stable from frame to frame, and the fade eases, so a
            // word does not flicker as it crosses another.
            const activeLead = active >= 0 ? leads[active] ?? active : -1;
            const nearest = (group: Group) => Math.min(...group.all.map(placement => placement.z));
            const rank = (group: Group) => {
                if (group.index === activeLead) return 0;
                if (!group.solid) return 3;
                const singing = group.all.some(member => member.unit.startMs <= now && now < member.unit.endMs);
                return singing ? 1 : 2;
            };
            ordered.length = 0;
            for (const group of groups.values()) ordered.push(group);
            ordered.sort((a, b) => rank(a) - rank(b) || (rank(a) === 3 ? nearest(a) - nearest(b) : b.index - a.index));
            const fadeIn = 1 - Math.exp(-dt / 160);
            const fadeOut = 1 - Math.exp(-dt / 60);
            taken.length = 0;
            for (const group of ordered) {
                let clear = 1;
                if (group.index !== activeLead) {
                    for (const other of taken) {
                        const overlap = overlapOf(group.box, other);
                        if (overlap) clear = Math.min(clear, 1 - 0.75 * Math.min(1, overlap.covered * 1.5));
                    }
                }
                const previous = clearOf.get(group.index) ?? clear;
                const visibility = previous + (clear - previous) * (clear < previous ? fadeOut : fadeIn);
                clearOf.set(group.index, visibility);
                for (const placement of group.all) {
                    const { box } = placement;
                    placement.item.style.transform = `translate(${box.x.toFixed(1)}px, ${box.y.toFixed(1)}px) ` +
                        `translate(-50%, -50%) rotate(${placement.turn.toFixed(2)}deg) scale(${placement.scale.toFixed(4)})`;
                    placement.item.style.opacity = (placement.alpha * visibility).toFixed(3);
                }
                // A word too faint to read does not hide the ones behind it.
                const brightness = Math.max(...group.all.map(placement => placement.alpha)) * visibility;
                if (brightness > 0.12) taken.push(group.box);
            }
            for (const index of clearOf.keys()) if (!groups.has(index)) clearOf.delete(index);
            placing.length = 0;
        };
        /** How far two boxes overlap on each axis (with a little breathing room), and how much of `box` is covered. */
        const overlapOf = (box: Box, other: Box) => {
            const x = (box.width + other.width) / 2 + 6 - Math.abs(box.x - other.x);
            const y = (box.height + other.height) / 2 + 4 - Math.abs(box.y - other.y);
            if (x <= 0 || y <= 0) return null;
            return { x, y, covered: Math.min(1, (x * y) / Math.max(1, box.width * box.height)) };
        };
        const bursts = new LyricBursts();
        let activeCueUnit = -1;

        const showCue = (index: number, now: number) => {
            if (index === activeCueUnit) return;
            activeCueUnit = index;
            const element = index >= 0 ? items.current[index]?.querySelector<HTMLElement>(`.${lyricStyles.emphasis}`) ?? null : null;
            const cue = units[index]?.cue;
            if (!element || !cue) {
                bursts.release();
                return;
            }
            const remaining = cue.endMs - now;
            bursts.light(element, remaining,
                cue.particles && !reduceMotion && remaining >= MINIMUM_BURST_MS && now - cue.startMs < 140);
        };

        const draw = (time: number) => {
            measure(time - last);
            const dt = Math.min(64, time - last);
            last = time;
            const { start, end } = playbackRef.current;
            const now = getPlaybackElapsed(Date.now(), start, end);

            // The word being sung, or else the next one coming.
            let active = -1;
            let upcoming = -1;
            for (let index = 0; index < units.length; index++) {
                if (units[index].startMs > now) { upcoming = index; break; }
                if (now < units[index].endMs) active = index;
            }
            // The camera stays on the sung word, or on the last one in a gap, and glides to the next word so it
            // arrives as that word is due. The glide takes the whole gap (at least 450ms, at most 1.6s), so after a
            // line ends the camera keeps moving to the next line instead of jumping there.
            const from = units[active] ?? units[upcoming - 1] ?? units[upcoming];
            const to = units[active >= 0 ? active + 1 : upcoming];
            let glide = 0;
            if (from && to && from !== to) {
                const window = Math.min(1600, Math.max(450, to.startMs - from.endMs + 450));
                glide = smoothstep(to.startMs - window, to.startMs, now);
            }
            const aimX = from ? from.x + ((to?.x ?? from.x) - from.x) * glide : 0;
            const aimY = from ? from.y + ((to?.y ?? from.y) - from.y) * glide : 0;
            const waiting = active < 0 ? (units[upcoming]?.startMs ?? now + WARP_GAP_MS * 2) - now : 0;

            // Instrumental gaps speed the stars up into warp streaks and pull focus away from the cover.
            const warpTarget = reduceMotion ? 0 : smoothstep(WARP_GAP_MS * 0.6, WARP_GAP_MS * 1.6, waiting);
            warp += (warpTarget - warp) * (1 - Math.exp(-dt / 450));

            // A critically damped spring follows the aim: it eases in and out of every move and never overshoots,
            // where plain exponential smoothing started each move at full speed.
            [camX, camVX] = springTo(camX, camVX, aimX * width * 0.85, dt);
            [camY, camVY] = springTo(camY, camVY, aimY * height * 0.85, dt);
            const sway = reduceMotion ? 0 : 1;
            const viewX = camX + Math.sin(time / 3200) * width * 0.025 * sway;
            const viewY = camY + Math.cos(time / 4100) * height * 0.02 * sway;
            const tilt = Math.sin(time / 5300) * 1.4 * sway;

            if (backdrop.current) {
                backdrop.current.style.transform =
                    `translate(${(-viewX * 0.15).toFixed(1)}px, ${(-viewY * 0.15).toFixed(1)}px) scale(1.15)`;
                // Only the cover is blurred; in the gaps it blurs further so the focus moves to the stars.
                const blur = backdropMode === "album" ? Math.round(14 + warp * 18) : 0;
                if (blur !== backdropBlur) {
                    backdropBlur = blur;
                    backdrop.current.style.filter = blur ? `blur(${blur}px) saturate(1.2) brightness(0.55)` : "";
                }
            }

            const centerX = width / 2;
            const centerY = height / 2;
            const project = (x: number, y: number, z: number, parallax: number) => {
                const scale = FOCAL / (FOCAL + z);
                return {
                    scale,
                    x: (x - viewX * parallax) * scale + centerX,
                    y: (y - viewY * parallax) * scale + centerY - (1 - Math.min(1, scale)) * height * HORIZON_LIFT,
                };
            };

            // Stars: a steady flight that speeds up into warp in the gaps between lines.
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            context.clearRect(0, 0, width, height);
            context.translate(centerX, centerY);
            context.rotate(tilt * Math.PI / 180);
            context.translate(-centerX, -centerY);
            // The star speed eases toward its target (cruise, or warp in the gaps) over most of a second, so it
            // never jumps with each word.
            const targetSpeed = reduceMotion ? 0.25 : 1 + warp * 2.4;
            starSpeed += (targetSpeed - starSpeed) * (1 - Math.exp(-dt / 700));
            const velocity = SPEED * starSpeed;
            context.lineCap = "round";
            readPalette(time);
            for (const star of stars) {
                star.z -= velocity * dt;
                if (star.z <= 12) spawnStar(star, true);
                const head = project(star.x, star.y, star.z, 0.6);
                // The tail is where the star was a few frames ago, so faster stars draw longer streaks.
                const tail = project(star.x, star.y, star.z + velocity * 80, 0.6);
                // Stars fade in from the distance and fade out as they reach the camera, instead of popping in and out.
                const alpha = (1 - smoothstep(STAR_FAR_Z * 0.55, STAR_FAR_Z, star.z)) * smoothstep(12, 260, star.z) * 0.95;
                if (alpha <= 0.02 || head.x < -40 || head.x > width + 40 || head.y < -40 || head.y > height + 40) continue;
                // Each streak runs from one album colour at the tail into a brighter neighbouring colour at the head.
                const gradient = context.createLinearGradient(tail.x, tail.y, head.x, head.y);
                const stops = streakStops[star.tint];
                gradient.addColorStop(0, stops[0]);
                gradient.addColorStop(0.55, stops[1]);
                gradient.addColorStop(1, stops[2]);
                context.globalAlpha = alpha;
                context.strokeStyle = gradient;
                context.lineWidth = Math.min(4, 0.9 + head.scale * 2);
                context.beginPath();
                context.moveTo(tail.x, tail.y);
                context.lineTo(head.x + 0.01, head.y);
                context.stroke();
            }
            context.globalAlpha = 1;

            // Words: placed in depth, with the time fed to the shared CSS for the sung-progress gradient and letters.
            for (let index = 0; index < units.length; index++) {
                const unit = units[index];
                const end = leaves[index];
                const z = depthOf(unit, now, end);
                if (z > FAR_Z) break;
                if (z < -HOLD_DRIFT_Z - FLY_PAST_Z) continue;
                // A backing vocal goes where its lead would if that left with it, so it stays in place when the lead
                // is over first.
                const leadIndex = leads[index];
                const anchor = leadIndex === undefined ? unit : units[leadIndex];
                const anchorZ = leadIndex === undefined ? z : depthOf(anchor, now, end);
                if (FOCAL + anchorZ < 40) continue;

                let alpha: number;
                let blur: number;
                // How far the word has flown past since it was sung, 0 to 1.
                let past = 0;
                if (z > 0) {
                    // Upcoming words stay in the background (at most about half bright) so the sung word stands out.
                    alpha = (0.2 + 0.35 * (1 - smoothstep(0, 900, z))) * (1 - smoothstep(FAR_Z * 0.75, FAR_Z, z));
                    blur = Math.min(4, z / 350);
                } else {
                    // Only the flight after the word ends counts, so a long-held word stays sharp while it is sung.
                    // It fades faster than it blurs, so it leaves as a soft glow instead of a smear.
                    past = Math.min(1, Math.max(0, now - end) * SPEED * 1.4 / FLY_PAST_Z);
                    alpha = 1 - smoothstep(0, 0.6, past);
                    blur = 12 * past ** 1.6;
                }
                const item = items.current[index];
                if (!item || alpha <= 0.01) continue;

                visible.add(index);
                if (!shown.has(index)) {
                    shown.add(index);
                    item.hidden = false;
                }
                const size = sizeOf(index, item);
                // Its own route: it swings in from its side of the tunnel, easing onto its place as it nears, and
                // leaves drifting and turning its own way. Reduced motion keeps the straight path.
                const far = reduceMotion || anchorZ <= 0 ? 0 : Math.min(1, anchorZ / FAR_Z);
                const swing = far * far;
                const away = reduceMotion ? 0 : past * past;
                const point = project(
                    (anchor.x + anchor.curveX * swing + anchor.exitX * away) * width,
                    (anchor.y + anchor.curveY * swing + anchor.exitY * away) * height, anchorZ, 1);
                const scale = point.scale * size.scale;
                const box = { x: point.x, y: point.y, width: size.width * scale, height: size.height * scale };
                // Drawn after every word is placed: backing vocals glue under their lead, then words step aside.
                const placement = placements[index] ??= { index, item, unit, box, z: anchorZ, scale, turn: 0, alpha: 0 };
                placement.item = item;
                placement.unit = unit;
                placement.box = box;
                placement.z = anchorZ;
                placement.scale = scale;
                placement.turn = tilt + anchor.spin * away;
                placement.alpha = unit.backing ? alpha * 0.8 : alpha;
                const leadItem = leadIndex === undefined ? null : items.current[leadIndex];
                const leadSize = leadIndex !== undefined && leadItem ? sizeOf(leadIndex, leadItem) : undefined;
                placement.above = leadSize && {
                    x: point.x, y: point.y,
                    width: leadSize.width * point.scale * leadSize.scale, height: leadSize.height * point.scale * leadSize.scale,
                };
                placing.push(placement);
                // Filter, stacking and the sung time change the item's styles, so they are written only when they change.
                // The time matters only while the word is sung (and once right after, to finish its sweep).
                const filter = blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : "";
                const zIndex = String(Math.round(5000 - anchorZ));
                const sung = index === active;
                const written = writtenStyles[index] ??= { filter: "", zIndex: "", sung: false, phase: -1 };
                if (written.filter !== filter) item.style.filter = written.filter = filter;
                if (written.zIndex !== zIndex) item.style.zIndex = written.zIndex = zIndex;
                // Before its start or after its end a word's sweep does not change, so one write covers that phase.
                const phase = now < unit.startMs ? 0 : now <= unit.endMs + SETTLE_MS ? 1 : 2;
                if (phase === 1 || written.phase !== phase) {
                    item.style.setProperty("--lyric-ms", String(now));
                    const sweep = sweeps[index];
                    if (sweep) applySweep(sweep, now);
                    written.phase = phase;
                }
                if (written.sung !== sung) {
                    written.sung = sung;
                    if (sung) item.dataset.sung = "true";
                    else delete item.dataset.sung;
                }
            }
            settle(dt, active, now);

            for (const index of shown) {
                if (visible.has(index)) continue;
                shown.delete(index);
                const item = items.current[index];
                if (item) {
                    item.hidden = true;
                    bursts.forget(item);
                }
            }
            visible.clear();

            // Lyric themes light up and burst while their phrase is sung, as in the list view.
            const cue = units[active]?.cue;
            showCue(cue && cue.automatic && cue.startMs <= now && now < cue.endMs ? active : -1, now);

            if (onScreen) frame = window.requestAnimationFrame(draw);
        };
        frame = window.requestAnimationFrame(draw);

        return () => {
            window.cancelAnimationFrame(frame);
            observer.disconnect();
            visibility.disconnect();
            showCue(-1, 0);
            // A restarted loop starts from an empty stage, so no word stays frozen where this one left it.
            for (const index of shown) {
                const item = items.current[index];
                if (!item) continue;
                item.hidden = true;
                bursts.forget(item);
            }
        };
    }, [units, reduceMotion, backdropMode]);

    return (
        <div ref={stage} className={styles.stage} role="group" aria-label="Song lyrics, tunnel view"
            data-backdrop={showCover ? "album" : backdropMode === "album" ? "tint" : backdropMode}>
            {showCover && <img ref={backdrop as RefObject<HTMLImageElement>} className={styles.backdrop}
                src={albumArt} alt="" aria-hidden="true" />}
            {!showCover && backdropMode !== "amoled" && <div ref={backdrop as RefObject<HTMLDivElement>}
                className={styles.tint} aria-hidden="true" />}
            {backdropMode !== "amoled" && <div className={styles.vignette} aria-hidden="true" />}
            <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
            <div className={styles.words} aria-hidden="true">
                {units.map((unit, index) => (
                    <div key={index} ref={element => { items.current[index] = element; }} className={styles.item} hidden
                        data-backing={unit.backing || undefined}>
                        <div className={`${lyricStyles.line} ${styles.line}`} dir="auto" aria-current="true">
                            {unit.content}
                        </div>
                    </div>
                ))}
            </div>
            <ol className={styles.srOnly}>
                {lines.map((line, index) => <li key={index}>{line.text}</li>)}
            </ol>
        </div>
    );
}

export default TunnelLyrics;
