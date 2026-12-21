import {
    memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEventHandler, type Ref,
} from "react";
import { animate, useIsPresent, useReducedMotion } from "motion/react";
import {
    PiCircleFill, PiCornersInFill, PiCornersOutFill, PiCubeFocusFill, PiDropHalfFill, PiImageSquareFill, PiQuotesFill, PiSparkleFill,
} from "react-icons/pi";
import type { ApiRespond } from "utils/types";
import { getPlainLyricEmphasis, prepareLyricEmphasis, splitLyricEffectWords } from "utils/lyricEmphasis";
import {
    fetchLyrics, findLyricLine, getPlaybackElapsed, lyricDisplayEnd, lyricParticleSpeed, lyricRows, LyricsRateLimit, readCachedLyrics,
    type LyricLine, type LyricParticleSource, type LyricWord, type Lyrics,
    splitBackingVocals,
} from "utils/lyrics";
import styles from "./SpotifyLyrics.module.scss";
import TunnelLyrics, { type TunnelBackdrop } from "./TunnelLyrics";
import { lineAccents, renderLyricWords, shattersLetters, themePresentation, type WordAccents } from "./lyricWords";
import { applySweep, measureSweep, type SweepStrip } from "./lyricSweep";
import { RowLag } from "./rowLag";

const sweepTargets = `.${styles.word}, .${styles.accentWord}`;
const sweepLetters = `.${styles.letter}`;

type Playback = ApiRespond["spotify"]["timestamps"];
type RequestState = Lyrics | { kind: "loading" } | { kind: "error"; retryAt?: number };
type OnParticleTiming = (source: LyricParticleSource | null) => void;
const particlePreference = "lechixy:presence:lyric-particles";
const tunnelPreference = "lechixy:presence:lyric-tunnel";
/** Set when the automatic tunnel ran too slowly here, so later visits start in the list view. */
const tunnelTooSlow = "lechixy:presence:lyric-tunnel-slow";
const tunnelBackdropPreference = "lechixy:presence:lyric-tunnel-backdrop";
/** The tunnel background choices, in the order the button cycles through them. */
const tunnelBackdrops: { value: TunnelBackdrop; label: string; icon: typeof PiCircleFill }[] = [
    { value: "album", label: "Album cover", icon: PiImageSquareFill },
    { value: "tint", label: "Album colours", icon: PiDropHalfFill },
    { value: "amoled", label: "AMOLED black", icon: PiCircleFill },
];

/**
 * Whether to open in the tunnel view when the visitor hasn't chosen: only on devices that look able to
 * run it smoothly. The tunnel also measures its own frame rate and falls back to the list if it stutters.
 */
function tunnelByDefault() {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (nav.connection?.saveData) return false;
    if ((nav.hardwareConcurrency ?? 4) < 6) return false;
    if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
    return window.localStorage.getItem(tunnelTooSlow) !== "true";
}
const wordPreviewTime = 700;
const lyricModeNoticeMs = 3800;
const minimumBurstMs = 300;
const minimumBurstSpacingMs = 360;

export function SpotifyLyrics({ id, trackKey, query, playback, albumArt, toggleRef, onToggle, onParticleTiming }: {
    id: string;
    albumArt?: string;
    trackKey: string;
    query: string;
    playback: Playback;
    toggleRef: Ref<HTMLButtonElement>;
    onToggle: MouseEventHandler<HTMLButtonElement>;
    onParticleTiming?: OnParticleTiming;
}) {
    const [particles, setParticles] = useState(true);
    const [tunnel, setTunnel] = useState(false);
    /** True while the tunnel is on because of the device check rather than the visitor's own choice. */
    const [tunnelAuto, setTunnelAuto] = useState(false);
    const [backdrop, setBackdrop] = useState<TunnelBackdrop>("album");
    const [fullscreen, setFullscreen] = useState(false);
    const present = useIsPresent();
    const panel = useRef<HTMLElement>(null);
    const preview = useRef<HTMLButtonElement | null>(null);
    const previewTimer = useRef<number | undefined>(undefined);
    const [touchControls, setTouchControls] = useState(false);
    const touchTimer = useRef<number | undefined>(undefined);
    useEffect(() => {
        try {
            setParticles(window.localStorage.getItem(particlePreference) !== "off");
            const chosen = window.localStorage.getItem(tunnelPreference);
            const auto = chosen === null && tunnelByDefault();
            setTunnel(chosen === "on" || auto);
            setTunnelAuto(auto);
            const savedBackdrop = window.localStorage.getItem(tunnelBackdropPreference);
            if (tunnelBackdrops.some(option => option.value === savedBackdrop)) setBackdrop(savedBackdrop as TunnelBackdrop);
        } catch {
            // The default works with storage disabled.
        }
    }, []);
    useEffect(() => () => window.clearTimeout(touchTimer.current), []);
    useEffect(() => {
        const update = () => setFullscreen(document.fullscreenElement === panel.current && panel.current !== null);
        document.addEventListener("fullscreenchange", update);
        return () => document.removeEventListener("fullscreenchange", update);
    }, []);
    useLayoutEffect(() => {
        if (panel.current) panel.current.inert = !present;
    }, [present]);

    const clearPreview = useCallback(() => {
        window.clearTimeout(previewTimer.current);
        if (preview.current) delete preview.current.dataset.wordPreview;
        if (panel.current) delete panel.current.dataset.wordPreview;
        preview.current = null;
    }, []);

    useLayoutEffect(() => clearPreview, [clearPreview, present, trackKey]);

    const toggleParticles = () => {
        const enabled = !particles;
        setParticles(enabled);
        try {
            window.localStorage.setItem(particlePreference, enabled ? "on" : "off");
        } catch {
            // The setting still works for the current view.
        }
    };

    const toggleTunnel = () => {
        const enabled = !tunnel;
        setTunnel(enabled);
        setTunnelAuto(false);
        if (!enabled && document.fullscreenElement === panel.current) void document.exitFullscreen().catch(() => {});
        try {
            window.localStorage.setItem(tunnelPreference, enabled ? "on" : "off");
        } catch {
            // The setting still works for the current view.
        }
    };

    const toggleFullscreen = () => {
        if (document.fullscreenElement === panel.current) void document.exitFullscreen().catch(() => {});
        else void panel.current?.requestFullscreen().catch(() => {});
    };

    const backdropIndex = tunnelBackdrops.findIndex(option => option.value === backdrop);
    const backdropOption = tunnelBackdrops[backdropIndex];
    const nextBackdrop = tunnelBackdrops[(backdropIndex + 1) % tunnelBackdrops.length];
    const BackdropIcon = backdropOption.icon;
    const cycleBackdrop = () => {
        setBackdrop(nextBackdrop.value);
        try {
            window.localStorage.setItem(tunnelBackdropPreference, nextBackdrop.value);
        } catch {
            // The setting still works for the current view.
        }
    };

    const tunnelTooSlowHere = useCallback(() => {
        setTunnel(false);
        setTunnelAuto(false);
        if (document.fullscreenElement === panel.current) void document.exitFullscreen().catch(() => {});
        try {
            window.localStorage.setItem(tunnelTooSlow, "true");
        } catch {
            // The list view still takes over for this visit.
        }
    }, []);

    return (
        <aside ref={panel} id={id} className={styles.panel} aria-label="Lyrics" data-touch-controls={touchControls}
            data-tunnel={tunnel || undefined}
            aria-hidden={!present || undefined}
            onClick={event => {
                if (!present || !(event.target instanceof Element)) return;
                const word = event.target.closest<HTMLButtonElement>("button[data-lyric-effect]");
                if (!word) return;
                event.stopPropagation();
                const repeat = preview.current === word;
                clearPreview();
                if (repeat) void word.offsetWidth;
                preview.current = word;
                word.dataset.wordPreview = "true";
                event.currentTarget.dataset.wordPreview = "true";
                previewTimer.current = window.setTimeout(clearPreview, wordPreviewTime);
            }}
            onPointerUp={event => {
                if (event.pointerType !== "touch") return;
                setTouchControls(true);
                window.clearTimeout(touchTimer.current);
                touchTimer.current = window.setTimeout(() => setTouchControls(false), 3000);
            }}>
            <div className={styles.controls}>
                <button type="button" ref={toggleRef} className={`${styles.action} ${styles.iconAction}`} aria-expanded={true}
                    aria-label="Hide lyrics" title="Hide lyrics" aria-controls={id} onClick={onToggle}>
                    <PiQuotesFill aria-hidden="true" />
                </button>
                {tunnel && typeof document !== "undefined" && document.fullscreenEnabled && (
                    <button type="button" className={`${styles.action} ${styles.iconAction}`}
                        aria-label={fullscreen ? "Exit full screen" : "Full screen"} aria-pressed={fullscreen}
                        title={fullscreen ? "Exit full screen" : "Full screen"} onClick={toggleFullscreen}>
                        {fullscreen ? <PiCornersInFill aria-hidden="true" /> : <PiCornersOutFill aria-hidden="true" />}
                    </button>
                )}
                {tunnel && (
                    <button type="button" className={`${styles.action} ${styles.iconAction}`}
                        aria-label={`Background: ${backdropOption.label}. Switch to ${nextBackdrop.label}`}
                        title={`Background: ${backdropOption.label}`} onClick={cycleBackdrop}>
                        <BackdropIcon aria-hidden="true" />
                    </button>
                )}
                <button type="button" className={`${styles.action} ${styles.iconAction}`}
                    aria-label="Tunnel view" aria-pressed={tunnel} title="Tunnel view" onClick={toggleTunnel}>
                    <PiCubeFocusFill aria-hidden="true" />
                </button>
                {onParticleTiming && !tunnel && (
                    <button type="button" className={`${styles.action} ${styles.particles}`}
                        aria-label="Sync stars to lyrics" aria-pressed={particles}
                        title="Sync stars to lyrics" onClick={toggleParticles}>
                        <PiSparkleFill aria-hidden="true" />
                    </button>
                )}
            </div>
            <LyricsContent key={trackKey} trackKey={trackKey} query={query} playback={playback} present={present}
                tunnel={tunnel} albumArt={albumArt} backdrop={backdrop} onTunnelSlow={tunnelAuto ? tunnelTooSlowHere : undefined}
                onParticleTiming={particles ? onParticleTiming : undefined} />
        </aside>
    );
}

function LyricsContent({ trackKey, query, playback, present, tunnel, albumArt, backdrop, onTunnelSlow, onParticleTiming }: {
    trackKey: string; query: string; playback: Playback; present: boolean; tunnel: boolean; albumArt?: string;
    backdrop: TunnelBackdrop;
    onTunnelSlow?: () => void;
    onParticleTiming?: OnParticleTiming;
}) {
    const [state, setState] = useState<RequestState>({ kind: "loading" });
    const [attempt, setAttempt] = useState(0);
    const [retryReady, setRetryReady] = useState(true);
    const requestId = useRef(0);
    const retryAt = state.kind === "error" ? state.retryAt : undefined;
    const showScrollbar = useScrollIndicator();
    const modeLabel = state.kind === "plain" ? "Plain lyrics" : state.kind === "timed"
        ? state.lines.every(line => line.words) ? "Word by word"
            : state.lines.some(line => line.words) ? "Word and line timing" : "Line by line"
        : undefined;

    useLayoutEffect(() => {
        if (!present) return;
        const cached = readCachedLyrics(trackKey);
        if (cached) {
            setState(cached);
            return;
        }
        const id = ++requestId.current;
        const controller = new AbortController();
        let timeout: number | undefined;
        const current = () => requestId.current === id && !controller.signal.aborted;
        const debounce = window.setTimeout(async () => {
            timeout = window.setTimeout(() => {
                if (current()) setState({ kind: "error" });
                controller.abort();
            }, 8000);

            try {
                const lyrics = await fetchLyrics(trackKey, query, controller.signal);
                if (current()) setState(lyrics);
            } catch (error) {
                if (current()) {
                    const retryAt = error instanceof LyricsRateLimit ? error.retryAt : undefined;
                    setRetryReady(retryAt === undefined || retryAt <= Date.now());
                    setState({ kind: "error", retryAt });
                }
            } finally {
                window.clearTimeout(timeout);
            }
        }, 200);

        return () => {
            requestId.current++;
            controller.abort();
            window.clearTimeout(debounce);
            window.clearTimeout(timeout);
        };
    }, [trackKey, query, attempt, present]);

    useEffect(() => {
        if (retryAt === undefined || retryReady) return;
        let timer: number;
        const waitForCooldown = () => {
            const remaining = retryAt - Date.now();
            if (remaining <= 0) setRetryReady(true);
            else timer = window.setTimeout(waitForCooldown, Math.min(remaining, 2_147_483_647));
        };
        waitForCooldown();
        return () => window.clearTimeout(timer);
    }, [retryAt, retryReady]);

    return (
        <>
            {state.kind === "timed" && (tunnel
                ? <TunnelLyrics lines={state.lines} playback={playback} albumArt={albumArt} backdrop={backdrop}
                    onSlow={onTunnelSlow} />
                : <TimedLyrics lines={state.lines} playback={playback} present={present} onParticleTiming={onParticleTiming} />)}
            {state.kind === "plain" && (
                <div className={`${styles.viewport} ${styles.plain}`} tabIndex={0} role="group" aria-label="Song lyrics"
                    onScroll={event => showScrollbar(event.currentTarget)}>
                    <PlainLyricText text={state.text} />
                </div>
            )}
            {present && modeLabel && <LyricModeNotice key={modeLabel} label={modeLabel} />}
            {state.kind === "loading" && (
                <div className={styles.skeleton} role="status" aria-label="Loading lyrics">
                    <span /><span /><span /><span /><span />
                </div>
            )}
            {state.kind === "instrumental" && <p className={styles.message} role="status">Instrumental track</p>}
            {state.kind === "missing" && <p className={styles.message} role="status">Lyrics unavailable for this track</p>}
            {state.kind === "error" && (
                <div className={styles.message}>
                    <p role="status">{retryAt ? "Lyrics service is busy" : "Couldn’t load lyrics"}</p>
                    <button type="button" className={styles.action} disabled={!retryReady} onClick={() => {
                        if (retryAt !== undefined && Date.now() < retryAt) return;
                        setState({ kind: "loading" });
                        setAttempt(attempt => attempt + 1);
                    }}>Retry</button>
                </div>
            )}
        </>
    );
}

function LyricModeNotice({ label }: { label: string }) {
    const region = useRef<HTMLDivElement>(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        const anchor = region.current;
        if (!anchor) return;
        let inView = false;
        let wasVisible = false;
        let timer: number | undefined;
        const syncVisibility = () => {
            const visible = inView && !document.hidden;
            if (visible === wasVisible) return;
            wasVisible = visible;
            window.clearTimeout(timer);
            setShow(visible);
            if (visible) timer = window.setTimeout(() => setShow(false), lyricModeNoticeMs);
        };
        const observer = new IntersectionObserver(entries => {
            inView = (entries.at(-1)?.intersectionRatio ?? 0) >= 0.5;
            syncVisibility();
        }, { threshold: 0.5 });
        observer.observe(anchor);
        document.addEventListener("visibilitychange", syncVisibility);
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", syncVisibility);
            window.clearTimeout(timer);
        };
    }, []);

    return <div ref={region} className={styles.modeNotice} role="status">
        {show && <span style={{ "--lyric-mode-time": `${lyricModeNoticeMs}ms` } as CSSProperties}>{label}</span>}
    </div>;
}

function useScrollIndicator() {
    const timer = useRef<number | undefined>(undefined);
    useEffect(() => () => window.clearTimeout(timer.current), []);
    return (view: HTMLElement) => {
        view.dataset.scrolling = "true";
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => { delete view.dataset.scrolling; }, 520);
    };
}


const PlainLyricText = memo(function PlainLyricText({ text }: { text: string }) {
    const highlights = getPlainLyricEmphasis(text);
    let start = 0;
    return <>
        {highlights.map(emphasis => {
            const neutral = text.slice(start, emphasis.start);
            start = emphasis.end;
            return <span key={emphasis.start}>{neutral}<span className={styles.staticEmphasis}
                {...themePresentation(emphasis)}><InteractiveLyricWords text={text.slice(emphasis.start, emphasis.end)} /></span></span>;
        })}
        {text.slice(start)}
    </>;
});


const InteractiveLyricWords = memo(function InteractiveLyricWords({ text, words, accents, shatter }: {
    text: string; words?: LyricWord[]; accents?: WordAccents; shatter?: boolean;
}) {
    return splitLyricEffectWords(text, words).map((part, index) => {
        const content = renderLyricWords(part.text, part.words, accents, shatter);
        if (!part.interactive) return <span key={index}>{content}</span>;
        return (
            <button type="button" className={styles.effectWord} data-lyric-effect={part.text}
                style={{ "--word-preview-time": `${wordPreviewTime}ms` } as CSSProperties}
                aria-label={`Replay lyric effect for ${part.text}`} key={index}>
                <span className={styles.effectText}>{content}</span>
                <span className={styles.emphasisSymbols} aria-hidden="true" />
            </button>
        );
    });
});

function TimedLyrics({ lines, playback: { start, end }, present, onParticleTiming }: {
    lines: LyricLine[]; playback: Playback; present: boolean; onParticleTiming?: OnParticleTiming;
}) {
    const [active, setActive] = useState(-1);
    const [focus, setFocus] = useState(0);
    const [following, setFollowing] = useState(true);
    const viewport = useRef<HTMLDivElement>(null);
    const list = useRef<HTMLOListElement>(null);
    const followButton = useRef<HTMLButtonElement>(null);
    const scrollAnimation = useRef<{ stop(): void } | null>(null);
    const rowLag = useRef(new RowLag());
    const manualTimer = useRef<number | undefined>(undefined);
    const expectedScroll = useRef(0);
    const currentFocus = useRef(0);
    const follow = useRef(true);
    const reduceMotion = useReducedMotion();
    const showScrollbar = useScrollIndicator();
    const rows = useMemo(() => lyricRows(lines, end - start), [lines, end, start]);
    const emphasized = useMemo(() => rows.map(row => row.kind === "line" ? prepareVocalLayers(row) : null), [rows]);
    useLayoutEffect(() => {
        if (!present || !onParticleTiming) return;
        onParticleTiming(now => {
            const elapsed = getPlaybackElapsed(now, start, end);
            const index = findLyricLine(rows, elapsed);
            const row = rows[index];
            return row && elapsed < row.endMs ? lyricParticleSpeed(row, elapsed, rows[index + 1]?.startMs) : 1;
        });
        return () => onParticleTiming(null);
    }, [onParticleTiming, present, rows, start, end]);

    const align = useCallback((index: number, immediate: boolean) => {
        const view = viewport.current;
        const line = list.current?.children[index] as HTMLElement | undefined;
        if (!view || !line) return;
        const target = Math.min(view.scrollHeight - view.clientHeight,
            Math.max(0, line.offsetTop + line.offsetHeight / 2 - view.clientHeight * 0.33));
        const scrollTo = (position: number) => {
            view.scrollTop = position;
            expectedScroll.current = view.scrollTop;
        };
        scrollAnimation.current?.stop();
        if (immediate || reduceMotion || Math.abs(target - view.scrollTop) < 2) {
            rowLag.current.reset();
            scrollTo(target);
        } else {
            // A soft spring for the list, while each row trails it a little (rowLag), lower rows the most.
            scrollAnimation.current = animate(view.scrollTop, target, {
                type: "spring", stiffness: 170, damping: 23, restDelta: 0.5,
                onUpdate: position => {
                    const before = view.scrollTop;
                    scrollTo(position);
                    if (list.current) rowLag.current.drag(view, list.current, view.scrollTop - before);
                },
            });
        }
    }, [reduceMotion]);

    const resumeFollow = useCallback(() => {
        window.clearTimeout(manualTimer.current);
        if (followButton.current === document.activeElement) viewport.current?.focus({ preventScroll: true });
        follow.current = true;
        setFollowing(true);
        align(currentFocus.current, true);
    }, [align]);

    const pauseFollow = () => {
        scrollAnimation.current?.stop();
        follow.current = false;
        setFollowing(false);
        window.clearTimeout(manualTimer.current);
        manualTimer.current = window.setTimeout(resumeFollow, 4000);
    };

    useLayoutEffect(() => {
        const view = viewport.current;
        if (!present || !view) return;
        const panel = view.closest("aside");
        let visible = false;
        let frame = 0;
        let lastWallTime = 0;
        let lastActive: number | undefined;
        let lastFrame = performance.now();
        // The measured fill of the sung line, until the line or the layout changes.
        let sweep: { row: HTMLElement; strips: SweepStrip[] } | null = null;
        let emphasisElement: HTMLElement | null = null;
        let emphasisRow = -1;
        let emphasisIndex = -1;
        let lastBurstTime = -Infinity;

        const showEmphasis = (rowIndex: number, cueIndex: number, remainingMs = 0, burstMs = 0) => {
            if (rowIndex === emphasisRow && cueIndex === emphasisIndex) return;
            if (emphasisElement) {
                delete emphasisElement.dataset.emphasisActive;
                delete emphasisElement.dataset.emphasisBurst;
            }
            emphasisRow = rowIndex;
            emphasisIndex = cueIndex;
            emphasisElement = cueIndex >= 0
                ? list.current?.children[rowIndex]?.querySelector<HTMLElement>(`[data-emphasis-index="${cueIndex}"]`) ?? null
                : null;
            if (emphasisElement) {
                emphasisElement.style.setProperty("--meaning-onset-time", `${Math.min(185, remainingMs * 0.48)}ms`);
                emphasisElement.dataset.emphasisActive = "true";
                if (burstMs) {
                    emphasisElement.style.setProperty("--meaning-burst-time", `${burstMs}ms`);
                    emphasisElement.dataset.emphasisBurst = "true";
                }
            }
        };

        const update = (immediate = false) => {
            const now = Date.now();
            const elapsed = getPlaybackElapsed(now, start, end);
            const index = findLyricLine(rows, elapsed);
            const focusIndex = Math.max(0, index);
            const row = rows[index];
            const next = rows[index + 1];
            const current = row && elapsed < lyricDisplayEnd(row, next) ? index : -1;
            if (lastActive !== current) {
                lastActive = current;
                setActive(current);
            }
            const seeking = now < lastWallTime || now - lastWallTime > 750;
            if (immediate || seeking || currentFocus.current !== focusIndex) {
                currentFocus.current = focusIndex;
                setFocus(focusIndex);
                if (follow.current) align(focusIndex, immediate || seeking);
            }
            if (current >= 0) {
                const element = list.current?.children[current] as HTMLElement | undefined;
                if (row.kind === "gap") {
                    element?.style.setProperty("--gap-progress", String((elapsed - row.startMs) / (row.endMs - row.startMs)));
                } else if (row.words && element) {
                    // Unclamped: a held word's letters keep settling for a moment after the line's last word.
                    element.style.setProperty("--lyric-ms", String(elapsed));
                    if (sweep?.row !== element) sweep = { row: element, strips: measureSweep(element, sweepTargets, sweepLetters) };
                    applySweep(sweep.strips, elapsed);
                }
            }
            const cues = visible && !document.hidden && !panel?.dataset.wordPreview && current >= 0 && elapsed < row.endMs
                ? emphasized[current]?.cues
                : undefined;
            const cueIndex = cues?.findIndex(cue => cue.automatic && cue.startMs <= elapsed && elapsed < cue.endMs) ?? -1;
            const cue = cues?.[cueIndex];
            const remaining = cue ? Math.min(cue.endMs, row.endMs, next?.startMs ?? Infinity) - elapsed : 0;
            if (cue && remaining > 0) {
                if (current !== emphasisRow || cueIndex !== emphasisIndex) {
                    const canBurst = cue.particles && !reduceMotion && remaining >= minimumBurstMs && elapsed - cue.startMs < 140
                        && (now < lastBurstTime || now - lastBurstTime >= minimumBurstSpacingMs);
                    if (canBurst) lastBurstTime = now;
                    showEmphasis(current, cueIndex, remaining, canBurst ? Math.min(740, remaining * 0.94) : 0);
                }
            } else {
                showEmphasis(-1, -1);
            }
            lastWallTime = now;
        };

        const tick = (time: number) => {
            update();
            rowLag.current.step(time - lastFrame);
            lastFrame = time;
            frame = window.requestAnimationFrame(tick);
        };
        const syncVisibility = () => {
            window.cancelAnimationFrame(frame);
            if (visible && !document.hidden) {
                update(true);
                lastFrame = performance.now();
                frame = window.requestAnimationFrame(tick);
            } else {
                scrollAnimation.current?.stop();
                showEmphasis(-1, -1);
            }
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncVisibility();
        });
        const resize = new ResizeObserver(() => {
            sweep = null;
            if (follow.current) align(currentFocus.current, true);
        });

        // Align the first paint even when the visitor opens midway through the song.
        update(true);
        observer.observe(view);
        resize.observe(view);
        if (list.current) resize.observe(list.current);
        document.addEventListener("visibilitychange", syncVisibility);
        return () => {
            window.cancelAnimationFrame(frame);
            observer.disconnect();
            resize.disconnect();
            scrollAnimation.current?.stop();
            rowLag.current.reset();
            showEmphasis(-1, -1);
            document.removeEventListener("visibilitychange", syncVisibility);
        };
    }, [align, emphasized, present, reduceMotion, rows, start, end]);

    useEffect(() => () => window.clearTimeout(manualTimer.current), []);

    return (
        <>
            {!following && (
                <button ref={followButton} type="button" className={`${styles.action} ${styles.follow}`}
                    onClick={resumeFollow}>Follow lyrics</button>
            )}
            <div className={`${styles.viewport} ${styles.timed}`} ref={viewport} tabIndex={0} role="group"
                aria-label="Synchronized song lyrics" data-following={following}
                onWheel={(event) => { if (event.deltaY !== 0 && !event.ctrlKey) pauseFollow(); }}
                onTouchMove={pauseFollow}
                onKeyDown={(event) => {
                    if (event.key === " " && event.target instanceof HTMLButtonElement) return;
                    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) pauseFollow();
                }}
                onScroll={(event) => {
                    if (Math.abs(event.currentTarget.scrollTop - expectedScroll.current) <= 1) return;
                    expectedScroll.current = event.currentTarget.scrollTop;
                    showScrollbar(event.currentTarget);
                    pauseFollow();
                }}>
                <ol ref={list} className={styles.lines} role="list">
                    {rows.map((row, index) => row.kind === "gap" ? (
                        <li key={index} className={styles.gap} data-active={index === active} aria-hidden="true">
                            <span className={styles.dots}><i /><i /><i /></span>
                        </li>
                    ) : <LyricRow key={index} line={row} presentation={emphasized[index]!} active={index === active}
                        distance={Math.min(Math.abs(index - focus), 3)} />)}
                </ol>
            </div>
        </>
    );
}

type LayerPresentation = { line: LyricLine; pieces: ReturnType<typeof prepareLyricEmphasis>["pieces"] };
type VocalPresentation = {
    cues: ReturnType<typeof prepareLyricEmphasis>["cues"];
    lead: LayerPresentation | null;
    backing: LayerPresentation | null;
};

/**
 * A line's lead and backing vocals, each with its themes. The cues list the lead's first, then the backing's,
 * which is the order the row numbers its themed words in (data-emphasis-index).
 */
function prepareVocalLayers(line: LyricLine): VocalPresentation {
    const layers = splitBackingVocals(line);
    const lead = layers.lead && prepareLyricEmphasis(layers.lead);
    const backing = layers.backing && prepareLyricEmphasis(layers.backing);
    return {
        cues: [...(lead?.cues ?? []), ...(backing?.cues ?? [])],
        lead: lead && layers.lead && { line: layers.lead, pieces: lead.pieces },
        backing: backing && layers.backing && { line: layers.backing, pieces: backing.pieces },
    };
}

const LyricRow = memo(function LyricRow({ presentation, active, distance }: {
    line: LyricLine; presentation: VocalPresentation; active: boolean; distance: number;
}) {
    const leadAccents = useMemo(() => presentation.lead && lineAccents(presentation.lead.line), [presentation]);
    const backingAccents = useMemo(() => presentation.backing && lineAccents(presentation.backing.line), [presentation]);
    let cueIndex = 0;
    const renderPieces = (pieces: LayerPresentation["pieces"], accents: WordAccents | null) => pieces.map(({ text, words, emphasis }, index) => {
        if (!emphasis) return <span key={index}>{renderLyricWords(text, words, accents ?? undefined)}</span>;
        return (
            <span key={index} className={styles.emphasis} {...themePresentation(emphasis)}
                data-emphasis-index={cueIndex++}
                data-emphasis-theme={emphasis.theme}>
                <span className={styles.emphasisSymbols} aria-hidden="true" />
                <span className={styles.emphasisText} data-word-timed={Boolean(words)}>
                    <InteractiveLyricWords text={text} words={words} accents={accents ?? undefined}
                        shatter={shattersLetters(emphasis)} />
                </span>
            </span>
        );
    });

    // Backing vocals (the bracketed words) sit under the lead as a smaller second row, so both read together.
    return (
        <li className={styles.line} dir="auto" aria-current={active ? "true" : undefined} data-distance={distance}
            data-sweep-strip>
            {presentation.lead && renderPieces(presentation.lead.pieces, leadAccents)}
            {presentation.backing && (
                <span className={styles.backingVocals} data-alone={!presentation.lead || undefined} data-sweep-strip>
                    {renderPieces(presentation.backing.pieces, backingAccents)}
                </span>
            )}
        </li>
    );
});

