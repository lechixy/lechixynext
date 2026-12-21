import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { prepareLyricEmphasis } from "utils/lyricEmphasis";
import { getPlaybackElapsed, splitBackingVocals, type LyricLine, type LyricWord } from "utils/lyrics";
import type { ApiRespond } from "utils/types";
import { lineAccents, renderLyricWords, themePresentation } from "./lyricWords";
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
const FAR_Z = 2600;
const STAR_FAR_Z = 2400;
/** How long a finished word takes to fly past and fade, in depth units. */
const FLY_PAST_Z = 300;
/** A sung word drifts this far forward at most while it is held. */
const HOLD_DRIFT_Z = 60;
/** The vanishing point sits this far above the centre (fraction of the height), so new words rise from the top. */
const HORIZON_LIFT = 0.22;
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
        const lineUnits: Omit<TunnelUnit, "x" | "y">[] = [];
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
                                {renderLyricWords(text, words, accents)}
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

    lines.forEach((source, lineIndex) => {
        const layers = splitBackingVocals({ ...source, words: timedWords(source, lines[lineIndex + 1]) });
        const lead = layers.lead ? layerUnits(layers.lead, false) : [];
        const backing = layers.backing ? layerUnits(layers.backing, true, lead.length > 0) : [];

        // Organic staggering: the first word of a line starts near the axis and the rest alternate sides,
        // so the words waiting behind stay readable. Lines lean above and below the axis in turn.
        const random = seeded(lineIndex * 7919 + 17);
        const side = random() < 0.5 ? -1 : 1;
        const lineY = (lineIndex % 2 ? 0.06 : -0.06) + (random() - 0.5) * 0.06;
        const placed: TunnelUnit[] = (lead.length ? lead : backing).map((unit, index) => {
            const direction = index % 2 === 0 ? side : -side;
            const spread = index === 0 ? 0.05 : 0.07 + random() * 0.15;
            return {
                ...unit,
                x: direction * spread * (0.6 + random() * 0.4),
                y: lineY + (random() - 0.5) * 0.14 + (lead.length ? 0 : BACKING_ONLY_DROP),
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
                placed.push({
                    ...unit,
                    endMs: Math.max(unit.endMs, partner.endMs),
                    x: partner.x + (order - (siblings - 1) / 2) * BACKING_SPACING,
                    y: partner.y + BACKING_DROP,
                });
            });
        }
        units.push(...placed.sort((a, b) => a.startMs - b.startMs));
    });
    return units;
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
            });
            list.forEach((item, index) => {
                if (!item) return;
                item.style.visibility = "";
                item.hidden = !shown.has(index);
            });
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
        let activeCue: HTMLElement | null = null;
        let activeCueUnit = -1;

        const showCue = (index: number, now: number) => {
            if (index === activeCueUnit) return;
            if (activeCue) {
                delete activeCue.dataset.emphasisActive;
                delete activeCue.dataset.emphasisBurst;
            }
            activeCueUnit = index;
            activeCue = index >= 0 ? items.current[index]?.querySelector<HTMLElement>(`.${lyricStyles.emphasis}`) ?? null : null;
            const cue = units[index]?.cue;
            if (!activeCue || !cue) return;
            const remaining = cue.endMs - now;
            activeCue.style.setProperty("--meaning-onset-time", `${Math.min(185, remaining * 0.48)}ms`);
            activeCue.dataset.emphasisActive = "true";
            if (cue.particles && !reduceMotion && remaining >= MINIMUM_BURST_MS && now - cue.startMs < 140) {
                activeCue.style.setProperty("--meaning-burst-time", `${Math.min(740, remaining * 0.94)}ms`);
                activeCue.dataset.emphasisBurst = "true";
            }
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
            let sungBox: { x: number; y: number; width: number; height: number } | null = null;
            for (let index = Math.max(0, (active >= 0 ? active : upcoming) - 6); index < units.length && index >= 0; index++) {
                const unit = units[index];
                let z: number;
                if (now < unit.startMs) {
                    z = (unit.startMs - now) * SPEED;
                    if (z > FAR_Z) break;
                } else {
                    // A backing vocal holds still under its lead instead of drifting closer, so it stays the
                    // smaller of the two however long it is held.
                    const held = unit.backing ? 0 : Math.min((Math.min(now, unit.endMs) - unit.startMs) * SPEED * 0.08, HOLD_DRIFT_Z);
                    z = -held - Math.max(0, now - unit.endMs) * SPEED * 1.4;
                    if (z < -HOLD_DRIFT_Z - FLY_PAST_Z) continue;
                }
                if (FOCAL + z < 40) continue;

                let alpha: number;
                let blur: number;
                if (z > 0) {
                    // Upcoming words stay in the background (at most about half bright) so the sung word stands out.
                    alpha = (0.2 + 0.35 * (1 - smoothstep(0, 900, z))) * (1 - smoothstep(FAR_Z * 0.75, FAR_Z, z));
                    blur = Math.min(4, z / 350);
                } else {
                    // Only the flight after the word ends counts, so a long-held word stays sharp while it is sung.
                    // It fades faster than it blurs, so it leaves as a soft glow instead of a smear.
                    const past = Math.min(1, Math.max(0, now - unit.endMs) * SPEED * 1.4 / FLY_PAST_Z);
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
                let size = fit.get(index);
                if (size === undefined) {
                    // Long words shrink so they still fit the stage at the focus plane.
                    size = {
                        scale: Math.min(1, (width * 0.82) / Math.max(1, item.offsetWidth)),
                        width: item.offsetWidth,
                        height: item.offsetHeight,
                    };
                    fit.set(index, size);
                }
                const point = project(unit.x * width, unit.y * height, z, 1);
                const scale = point.scale * size.scale;
                const box = { x: point.x, y: point.y, width: size.width * scale, height: size.height * scale };
                if (index === active) sungBox = box;
                else if (sungBox && z > 0) {
                    // An upcoming word that drifts across the sung one fades back so the two never read as one.
                    const overlapX = Math.max(0, (box.width + sungBox.width) / 2 - Math.abs(box.x - sungBox.x));
                    const overlapY = Math.max(0, (box.height + sungBox.height) / 2 - Math.abs(box.y - sungBox.y));
                    const covered = (overlapX * overlapY) / Math.max(1, box.width * box.height);
                    alpha *= 1 - 0.75 * Math.min(1, covered * 1.5);
                }
                item.style.transform = `translate(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px) translate(-50%, -50%) ` +
                    `rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
                if (unit.backing) alpha *= 0.8;
                item.style.opacity = alpha.toFixed(3);
                // Filter, stacking and the sung time change the item's styles, so they are written only when they change.
                // The time matters only while the word is sung (and once right after, to finish its sweep).
                const filter = blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : "";
                const zIndex = String(Math.round(5000 - z));
                const sung = index === active;
                const written = writtenStyles[index] ??= { filter: "", zIndex: "", sung: false, phase: -1 };
                if (written.filter !== filter) item.style.filter = written.filter = filter;
                if (written.zIndex !== zIndex) item.style.zIndex = written.zIndex = zIndex;
                // Before its start or after its end a word's sweep does not change, so one write covers that phase.
                const phase = now < unit.startMs ? 0 : now <= unit.endMs ? 1 : 2;
                if (phase === 1 || written.phase !== phase) {
                    item.style.setProperty("--lyric-ms", String(now));
                    written.phase = phase;
                }
                if (written.sung !== sung) {
                    written.sung = sung;
                    if (sung) item.dataset.sung = "true";
                    else delete item.dataset.sung;
                }
            }
            for (const index of shown) {
                if (visible.has(index)) continue;
                shown.delete(index);
                const item = items.current[index];
                if (item) item.hidden = true;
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
                if (item) item.hidden = true;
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
