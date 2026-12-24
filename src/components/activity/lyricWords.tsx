import { memo, type CSSProperties } from "react";
import { getLyricTheme } from "utils/lyricEmphasis";
import type { LyricLine, LyricWord } from "utils/lyrics";
import styles from "./SpotifyLyrics.module.scss";

// Word rendering shared by the list and tunnel lyric views: the sung-progress gradient,
// lyric theme colours and symbols, and the letter motion on long-held words.

const graphemeSegmenter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

export function themePresentation(emphasis: Parameters<typeof getLyricTheme>[0]) {
    const { colors, symbols, direction, middle, motion, letters } = getLyricTheme(emphasis);
    return {
        "data-symbol-motion": motion,
        "data-letter-motion": letters,
        style: {
            "--meaning-start": colors[0],
            "--meaning-end": colors[1],
            "--meaning-middle": middle,
            "--meaning-symbol-first": JSON.stringify(symbols[0]),
            "--meaning-symbol-second": JSON.stringify(symbols[1]),
            "--meaning-direction": direction,
        } as CSSProperties,
    };
}

export type WordAccents = { threshold: number; ending?: LyricWord };

/** Which words of a line are held long enough to animate their letters. */
export function lineAccents(line: LyricLine): WordAccents {
    const voiced = line.words?.filter(word => /\p{L}/u.test(word.text)) ?? [];
    const durations = voiced.map(word => word.endMs - word.startMs).sort((a, b) => a - b);
    const typical = durations.length > 1 ? durations[Math.floor((durations.length - 1) / 2)] : 600;
    const ending = voiced.at(-1);
    return {
        threshold: Math.max(650, typical * 1.45),
        ending: ending && ending.endMs - ending.startMs >= Math.max(550, typical * 1.35) ? ending : undefined,
    };
}

/** Whether a theme moves the letters of its words one by one when it bursts (`letters` in its style). */
export function shattersLetters(emphasis: Parameters<typeof getLyricTheme>[0]) {
    return Boolean(getLyricTheme(emphasis).letters);
}

/** `shatter` splits every word into letters, each knowing its place and a random way to fly (see _lyricLetters.scss). */
export function renderLyricWords(text: string, words?: LyricWord[], accents?: WordAccents, shatter = false) {
    const ending = accents?.ending;
    if (!words && shatter) return shards(text);
    return words?.map((word, index) => (
        <SungWord word={word} sustained={word.endMs - word.startMs >= (accents?.threshold ?? Infinity)}
            heldEnding={Boolean(ending && word.startMs === ending.startMs && word.endMs === ending.endMs)}
            shatter={shatter} key={index} />
    )) ?? text;
}

/** A repeatable random number in [0, 1) for a seed, so a letter scatters the same way on every render. */
function scatterRandom(seed: number) {
    let t = (seed + 0x6d2b79f5) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** A letter's place in its word, and where it would fly if the word burst: outward, mostly upward, at a random angle. */
function scatter(startMs: number, index: number, count: number) {
    const random = (salt: number) => scatterRandom(Math.round(startMs) * 31 + index * 977 + salt);
    const outward = count > 1 ? (index - (count - 1) / 2) / (count - 1) : 0;
    const chance = random(5);
    return {
        "--letter-out": (outward * 2).toFixed(3),
        "--letter-step": index - (count - 1) / 2,
        "--letter-edge": Math.abs(outward * 2).toFixed(3),
        "--letter-along": count > 1 ? (index / (count - 1)).toFixed(3) : 0,
        "--letter-side": index % 2 ? -1 : 1,
        "--letter-chance": chance.toFixed(3),
        "--burst-x": `${(outward * 1.5 + (random(1) - 0.5) * 1.1).toFixed(2)}em`,
        "--burst-y": `${(-0.25 - random(2) * 0.95 + (random(3) < 0.3 ? 1.1 : 0)).toFixed(2)}em`,
        "--burst-spin": `${Math.round((random(4) - 0.5) * 260)}deg`,
        "--burst-delay": `${Math.round(chance * 40)}ms`,
    };
}

/** A line without word timing still bursts apart letter by letter; spaces stay plain text so they keep their width. */
function shards(text: string) {
    const parts = graphemeSegmenter ? Array.from(graphemeSegmenter.segment(text), part => part.segment) : Array.from(text);
    let seed = 0;
    for (const character of text) seed = (seed * 31 + character.codePointAt(0)!) >>> 0;
    return parts.map((part, index) => /^\s+$/u.test(part) ? part : (
        <span key={index} className={styles.shard} style={scatter(seed, index, parts.length) as CSSProperties}>{part}</span>
    ));
}

const SungWord = memo(function SungWord({ word, sustained, heldEnding, shatter }: {
    word: LyricWord; sustained: boolean; heldEnding: boolean; shatter: boolean;
}) {
    const { text, startMs, endMs } = word;
    const core = text.trim();
    const timing = { "--word-start": startMs, "--word-length": Math.max(1, endMs - startMs) } as CSSProperties;
    if ((!sustained && !heldEnding && !shatter) || !core) return <span className={styles.word} style={timing}>{text}</span>;

    const start = text.indexOf(core);
    const letters = graphemeSegmenter && /^[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{M}\p{P}\p{N}]+$/u.test(core)
        ? Array.from(graphemeSegmenter.segment(core), part => part.segment)
        : [core];
    return <>
        <span className={styles.word} style={timing}>{text.slice(0, start)}</span>
        <span className={styles.spoken}>{core}</span>
        <span className={styles.accentWord} aria-hidden="true" data-held-ending={heldEnding}
            style={{ ...timing, "--letter-count": letters.length } as CSSProperties}>
            {letters.map((letter, index) => (
                <span key={index} className={styles.letter}
                    style={{ "--letter-index": index, ...(shatter && scatter(startMs, index, letters.length)) } as CSSProperties}>{letter}</span>
            ))}
        </span>
        <span className={styles.word} style={timing}>{text.slice(start + core.length)}</span>
    </>;
});
