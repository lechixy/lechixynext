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
    const { colors, symbols, direction, middle, motion } = getLyricTheme(emphasis);
    return {
        "data-symbol-motion": motion,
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

export function renderLyricWords(text: string, words?: LyricWord[], accents?: WordAccents) {
    const ending = accents?.ending;
    return words?.map((word, index) => (
        <SungWord word={word} sustained={word.endMs - word.startMs >= (accents?.threshold ?? Infinity)}
            heldEnding={Boolean(ending && word.startMs === ending.startMs && word.endMs === ending.endMs)} key={index} />
    )) ?? text;
}

const SungWord = memo(function SungWord({ word, sustained, heldEnding }: {
    word: LyricWord; sustained: boolean; heldEnding: boolean;
}) {
    const { text, startMs, endMs } = word;
    const core = text.trim();
    const timing = { "--word-start": startMs, "--word-length": Math.max(1, endMs - startMs) } as CSSProperties;
    if ((!sustained && !heldEnding) || !core) return <span className={styles.word} style={timing}>{text}</span>;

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
                <span key={index} className={styles.letter} style={{ "--letter-index": index } as CSSProperties}>{letter}</span>
            ))}
        </span>
        <span className={styles.word} style={timing}>{text.slice(start + core.length)}</span>
    </>;
});
