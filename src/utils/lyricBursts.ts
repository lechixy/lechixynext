// How a themed word lights up, bursts and lets go again. Shared by the list and tunnel lyric views and the preview page.
// A burst always plays to its end and the colours fade out softly, also when the song has moved on to the next word or line.
// SpotifyLyrics.module.scss draws what these attributes say:
//   data-emphasis-active    the word is being sung: its colours light up
//   data-emphasis-burst     its symbols and letters move
//   data-emphasis-leaving   it is over, but its colours still fade or its burst still plays

const shortestBurstMs = 620;
const longestBurstMs = 740;
/** How long after its duration a burst may still move: some letters and drawings start later or take longer. */
const burstTailMs = 800;
/** A little longer than the fade of --lyrics-emphasis-level in the stylesheet. */
const releaseMs = 500;

/** How long the burst of a word with `remainingMs` left lasts. A short word's burst plays on under the next words. */
export function burstDuration(remainingMs: number) {
    return Math.min(longestBurstMs, Math.max(shortestBurstMs, remainingMs * 0.94));
}

export class LyricBursts {
    private lit: HTMLElement | null = null;
    private readonly burstEnds = new Map<HTMLElement, number>();
    private readonly timers = new Map<HTMLElement, number>();

    /** Lights `element` up for the `remainingMs` it is still sung, with a burst if `burst`, and lets the last one go. */
    light(element: HTMLElement, remainingMs: number, burst: boolean) {
        if (this.lit !== element) this.release();
        this.lit = element;
        window.clearTimeout(this.timers.get(element));
        this.timers.delete(element);
        delete element.dataset.emphasisLeaving;
        element.style.setProperty("--meaning-onset-time", `${Math.min(185, remainingMs * 0.48)}ms`);
        element.dataset.emphasisActive = "true";
        if (!burst) return;
        if (element.dataset.emphasisBurst) {
            // Sung again while its last burst still plays: start over.
            delete element.dataset.emphasisBurst;
            void element.offsetWidth;
        }
        const duration = burstDuration(remainingMs);
        element.style.setProperty("--meaning-burst-time", `${duration}ms`);
        element.dataset.emphasisBurst = "true";
        this.burstEnds.set(element, performance.now() + duration + burstTailMs);
    }

    /** The lit word is over: its colours fade and its burst plays out. */
    release() {
        const element = this.lit;
        if (!element) return;
        this.lit = null;
        delete element.dataset.emphasisActive;
        element.dataset.emphasisLeaving = "true";
        const wait = Math.max(releaseMs, (this.burstEnds.get(element) ?? 0) - performance.now());
        this.timers.set(element, window.setTimeout(() => this.reset(element), wait));
    }

    /** Ends at once whatever still plays inside `root`, which is no longer shown. */
    forget(root: HTMLElement) {
        if (this.lit && root.contains(this.lit)) this.release();
        for (const element of [...this.timers.keys()]) {
            if (root.contains(element)) this.reset(element);
        }
    }

    private reset(element: HTMLElement) {
        window.clearTimeout(this.timers.get(element));
        this.timers.delete(element);
        this.burstEnds.delete(element);
        delete element.dataset.emphasisLeaving;
        delete element.dataset.emphasisBurst;
    }
}
