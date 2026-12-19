import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { prepareLyricEmphasis } from "utils/lyricEmphasis";
import { getPlaybackElapsed, type LyricLine, type LyricWord } from "utils/lyrics";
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
const BRACKETS = /[()[\]]/g;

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
    return groups.filter(group => group.some(token => token.text.trim()));
}

/**
 * Takes the brackets out of a line and notes which words were inside them. Lyrics put backing vocals in
 * brackets, and in the tunnel a bracket often lands in a different unit from its partner ("(dışarıdan" ...
 * "masumum)"), which reads as broken; those words are shown as backing vocals instead.
 */
function withoutBrackets(line: LyricLine, words: LyricWord[]) {
    let depth = 0;
    const backing: LyricWord[] = [];
    const cleaned = words.map(word => {
        let text = "";
        let inside = false;
        for (const char of word.text) {
            if (char === "(" || char === "[") depth++;
            else if (char === ")" || char === "]") depth = Math.max(0, depth - 1);
            else {
                text += char;
                if (depth > 0 && char.trim()) inside = true;
            }
        }
        const token = { ...word, text };
        if (inside) backing.push(token);
        return token;
    });
    const isBacking = (word: LyricWord) => backing.some(token => word.startMs >= token.startMs && word.startMs < token.endMs);
    return { line: { ...line, text: line.text.replace(BRACKETS, ""), words: cleaned }, isBacking };
}

function tunnelUnits(lines: LyricLine[]): TunnelUnit[] {
    const units: TunnelUnit[] = [];
    lines.forEach((source, lineIndex) => {
        const { line, isBacking } = withoutBrackets(source, timedWords(source, lines[lineIndex + 1]));
        const accents = lineAccents(line);
        const { cues, pieces } = prepareLyricEmphasis(line);
        const lineUnits: Omit<TunnelUnit, "x" | "y">[] = [];
        let cueIndex = 0;

        const pushWords = (tokens: LyricWord[]) => {
            const last = tokens.length - 1;
            const trimmed = tokens.map((token, index) => index === last ? { ...token, text: token.text.trimEnd() } : token)
                .map((token, index) => index === 0 ? { ...token, text: token.text.trimStart() } : token);
            const text = trimmed.map(token => token.text).join("");
            if (!text.trim()) return;
            lineUnits.push({
                themed: false,
                backing: isBacking(tokens[0]),
                startMs: tokens[0].startMs,
                endMs: tokens[last].endMs,
                content: renderLyricWords(text, trimmed, accents),
            });
        };

        for (const { text, words, emphasis } of pieces) {
            if (emphasis && words?.length) {
                lineUnits.push({
                    themed: true,
                    backing: isBacking(words[0]),
                    cue: cues[cueIndex++],
                    startMs: words[0].startMs,
                    endMs: words[words.length - 1].endMs,
                    content: (
                        <span className={lyricStyles.emphasis} {...themePresentation(emphasis)} data-emphasis-theme={emphasis.theme}>
                            <span className={lyricStyles.emphasisSymbols} aria-hidden="true" />
                            <span className={lyricStyles.emphasisText} data-word-timed="true">
                                {renderLyricWords(text.trim(), words, accents)}
                            </span>
                        </span>
                    ),
                });
                continue;
            }
            if (emphasis) cueIndex++;

            // Short, quick words travel together as one phrase ("in the", "ve bir"), but never across
            // the edge of a backing vocal.
            let chunk: LyricWord[] = [];
            let chunkWords = 0;
            for (const word of spokenWords(words ?? [])) {
                const length = word.map(token => token.text).join("").trim().length;
                const chunkChars = chunk.map(token => token.text).join("").trim().length;
                const quick = chunk.length > 0 && chunk[chunk.length - 1].endMs - chunk[0].startMs < MIN_UNIT_MS;
                const sameVoice = chunk.length > 0 && isBacking(chunk[0]) === isBacking(word[0]);
                if (chunk.length && !(quick && sameVoice && chunkWords < MAX_UNIT_WORDS && chunkChars + 1 + length <= MAX_UNIT_CHARS)) {
                    pushWords(chunk);
                    chunk = [];
                    chunkWords = 0;
                }
                chunk.push(...word);
                chunkWords++;
            }
            if (chunk.length) pushWords(chunk);
        }

        // Organic staggering: the first word of a line starts near the axis and the rest alternate sides,
        // so the words waiting behind stay readable. Lines lean above and below the axis in turn, and
        // backing vocals come in lower, under the lead.
        const random = seeded(lineIndex * 7919 + 17);
        const side = random() < 0.5 ? -1 : 1;
        const lineY = (lineIndex % 2 ? 0.06 : -0.06) + (random() - 0.5) * 0.06;
        lineUnits.forEach((unit, index) => {
            const direction = index % 2 === 0 ? side : -side;
            const spread = index === 0 ? 0.05 : 0.07 + random() * 0.15;
            units.push({
                ...unit,
                x: direction * spread * (0.6 + random() * 0.4),
                y: lineY + (random() - 0.5) * 0.14 + (unit.backing ? 0.14 : 0),
            });
        });
    });
    return units;
}

/** Frames measured before judging speed, after skipping the first ones (fonts and layout settling). */
const PROBE_SKIP_FRAMES = 30;
const PROBE_FRAMES = 120;
/** Slower than about 35 fps in the typical frame, or with frequent long frames, counts as too slow. */
const SLOW_MEDIAN_MS = 1000 / 35;
const SLOW_P90_MS = 50;

export function TunnelLyrics({ lines, playback, albumArt, onSlow }: {
    lines: LyricLine[];
    playback: Playback;
    albumArt?: string;
    /** Called once if the device can't keep the tunnel smooth while it is on screen. */
    onSlow?: () => void;
}) {
    const onSlowRef = useRef(onSlow);
    useEffect(() => { onSlowRef.current = onSlow; }, [onSlow]);
    const stage = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const backdrop = useRef<HTMLImageElement>(null);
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
        const readPalette = (time: number) => {
            if (time - paletteRead < 500) return;
            paletteRead = time;
            const style = getComputedStyle(container);
            palette = ["--home-primary", "--home-secondary", "--home-tertiary"]
                .map(name => toRgb(context, style.getPropertyValue(name).trim()) ?? WHITE);
        };

        const resize = () => {
            const box = container.getBoundingClientRect();
            ratio = Math.min(2, window.devicePixelRatio || 1);
            width = Math.max(1, box.width);
            height = Math.max(1, box.height);
            element.width = Math.round(width * ratio);
            element.height = Math.round(height * ratio);
            baseSize = Math.min(72, Math.max(22, height * 0.16));
            container.style.setProperty("--tunnel-font", `${baseSize}px`);
            fit.clear();
            const count = Math.round(Math.min(260, Math.max(80, (width * height) / 2600)));
            stars = Array.from({ length: count }, () => {
                const star = { x: 0, y: 0, z: 0, tint: 0 };
                spawnStar(star, false);
                return star;
            });
        };
        resize();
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
        let warp = 0;
        let backdropBlur = -1;
        let last = performance.now();
        let frame = 0;
        const shown = new Set<number>();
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
            // The camera aims at the sung word and starts turning to the next one just before it is due,
            // so a new line's first word is already in frame when it lands.
            const current = units[active] ?? units[upcoming];
            const next = units[active >= 0 ? active + 1 : upcoming];
            const lead = next && current !== next ? 1 - smoothstep(0, 450, next.startMs - now) : 0;
            const aimX = current ? current.x + ((next?.x ?? current.x) - current.x) * lead : 0;
            const aimY = current ? current.y + ((next?.y ?? current.y) - current.y) * lead : 0;
            const waiting = active < 0 ? (units[upcoming]?.startMs ?? now + WARP_GAP_MS * 2) - now : 0;

            // Instrumental gaps speed the stars up into warp streaks and pull focus away from the cover.
            const warpTarget = reduceMotion ? 0 : smoothstep(WARP_GAP_MS * 0.6, WARP_GAP_MS * 1.6, waiting);
            warp += (warpTarget - warp) * (1 - Math.exp(-dt / 450));

            // The camera centres the sung word, so the line scrolls past like a teleprompter in depth.
            const follow = 1 - Math.exp(-dt / 160);
            camX += (aimX * width * 0.85 - camX) * follow;
            camY += (aimY * height * 0.85 - camY) * follow;
            const sway = reduceMotion ? 0 : 1;
            const viewX = camX + Math.sin(time / 3200) * width * 0.025 * sway;
            const viewY = camY + Math.cos(time / 4100) * height * 0.02 * sway;
            const tilt = Math.sin(time / 5300) * 1.4 * sway;

            if (backdrop.current) {
                backdrop.current.style.transform =
                    `translate(${(-viewX * 0.15).toFixed(1)}px, ${(-viewY * 0.15).toFixed(1)}px) scale(1.15)`;
                const blur = Math.round(14 + warp * 18);
                if (blur !== backdropBlur) {
                    backdropBlur = blur;
                    backdrop.current.style.filter = `blur(${blur}px) saturate(1.2) brightness(0.55)`;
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

            // Stars: they move with the words, plus a kick on every new word and warp speed in the gaps.
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            context.clearRect(0, 0, width, height);
            context.translate(centerX, centerY);
            context.rotate(tilt * Math.PI / 180);
            context.translate(-centerX, -centerY);
            const kick = active >= 0 && !reduceMotion ? 0.8 * Math.exp(-(now - units[active].startMs) / 160) : 0;
            const velocity = SPEED * (reduceMotion ? 0.25 : 1 + kick + warp * 3.2);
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
                gradient.addColorStop(0, rgba(palette[(star.tint + 1) % 3], 0));
                gradient.addColorStop(0.55, rgba(palette[star.tint], alpha * 0.8));
                gradient.addColorStop(1, rgba(lighten(palette[star.tint], 0.45), alpha));
                context.strokeStyle = gradient;
                context.lineWidth = Math.min(4, 0.9 + head.scale * 2);
                context.beginPath();
                context.moveTo(tail.x, tail.y);
                context.lineTo(head.x + 0.01, head.y);
                context.stroke();
            }

            // Words: placed in depth, with the time fed to the shared CSS for the sung-progress gradient and letters.
            const visible = new Set<number>();
            let sungBox: { x: number; y: number; width: number; height: number } | null = null;
            for (let index = Math.max(0, (active >= 0 ? active : upcoming) - 6); index < units.length && index >= 0; index++) {
                const unit = units[index];
                let z: number;
                if (now < unit.startMs) {
                    z = (unit.startMs - now) * SPEED;
                    if (z > FAR_Z) break;
                } else {
                    const held = Math.min((Math.min(now, unit.endMs) - unit.startMs) * SPEED * 0.08, HOLD_DRIFT_Z);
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
                item.style.filter = blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : "";
                item.style.zIndex = String(Math.round(5000 - z));
                item.style.setProperty("--lyric-ms", String(now));
                if (index === active) item.dataset.sung = "true";
                else delete item.dataset.sung;
            }
            for (const index of shown) {
                if (visible.has(index)) continue;
                shown.delete(index);
                const item = items.current[index];
                if (item) item.hidden = true;
            }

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
    }, [units, reduceMotion]);

    return (
        <div ref={stage} className={styles.stage} role="group" aria-label="Song lyrics, tunnel view">
            {albumArt && <img ref={backdrop} className={styles.backdrop} src={albumArt} alt="" aria-hidden="true" />}
            <div className={styles.vignette} aria-hidden="true" />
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
