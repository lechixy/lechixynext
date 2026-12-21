// The karaoke fill of a sung line: one front that moves across the whole line along a smooth curve through
// the start and end of every word, with a wide soft edge, instead of a hard edge that restarts at each word.
// Shared by the list and tunnel lyric views. Words carry their timing as --word-start and --word-length.

/** How wide the soft edge of the fill is, relative to the line's font size. */
const SOFT_EDGE_EM = 1.1;
/** A word's fill is written again only once it has moved this far, in pixels. */
const WRITE_STEP_PX = 0.4;

type Target = { element: HTMLElement; left: number; width: number; written: number };

/** One run of words filled by one front: a line, or the backing vocals under it. */
export type SweepStrip = {
    targets: Target[];
    /** (time ms, reach px) pairs, rising in both. */
    keys: [number, number][];
    total: number;
    soft: number;
};

/**
 * Measures the words of `root` into strips (each element marked data-sweep-strip, or `root` itself) and
 * places every letter of a held word inside its word (--letter-x), for the fill to cross them in order.
 * `selector` matches the elements the fill colours: words and held-word letter groups.
 */
export function measureSweep(root: HTMLElement, selector: string, letterSelector: string): SweepStrip[] {
    const groups = new Map<Element, HTMLElement[]>();
    for (const element of root.querySelectorAll<HTMLElement>(selector)) {
        const strip = element.closest("[data-sweep-strip]") ?? root;
        const list = groups.get(strip);
        if (list) list.push(element);
        else groups.set(strip, [element]);
    }

    const strips: SweepStrip[] = [];
    for (const [strip, elements] of groups) {
        const keys: [number, number][] = [];
        const addKey = (time: number, reach: number) => {
            const last = keys[keys.length - 1];
            if (last && time <= last[0]) last[1] = Math.max(last[1], reach);
            else keys.push([time, Math.max(reach, last?.[1] ?? 0)]);
        };
        const targets: Target[] = [];
        let x = 0;
        for (const element of elements) {
            const width = inlineWidth(element);
            const start = Number.parseFloat(element.style.getPropertyValue("--word-start"));
            const length = Number.parseFloat(element.style.getPropertyValue("--word-length"));
            if (Number.isFinite(start) && Number.isFinite(length)) {
                addKey(start, x);
                addKey(start + Math.max(1, length), x + width);
            }
            targets.push({ element, left: x, width, written: Number.NaN });
            const letters = element.querySelectorAll<HTMLElement>(letterSelector);
            if (letters.length) {
                const origin = letters[0].offsetLeft;
                for (const letter of letters) letter.style.setProperty("--letter-x", `${letter.offsetLeft - origin}px`);
            }
            x += width;
        }
        if (keys.length < 2 || x <= 0) continue;
        const soft = Number.parseFloat(getComputedStyle(strip).fontSize) * SOFT_EDGE_EM || 24;
        strips.push({ targets, keys, total: x, soft });
    }
    return strips;
}

/** Moves each strip's front to where the fill is at `ms`. */
export function applySweep(strips: SweepStrip[], ms: number) {
    for (const { targets, keys, total, soft } of strips) {
        // The front is stretched so the soft edge starts wholly before the first letter and ends wholly after
        // the last: an unsung line is all unlit, a finished one all lit.
        const front = monotone(keys, ms) * (total + soft) / total;
        for (const target of targets) {
            const reach = Math.min(Math.max(front - target.left, -soft), target.width + soft * 2);
            if (Math.abs(reach - target.written) < WRITE_STEP_PX) continue;
            target.written = reach;
            target.element.style.setProperty("--reach", `${reach.toFixed(1)}px`);
        }
    }
}

/** Clears what applySweep wrote, so a line that is no longer sung falls back to its stylesheet look. */
export function clearSweep(strips: SweepStrip[]) {
    for (const { targets } of strips) {
        for (const target of targets) {
            target.element.style.removeProperty("--reach");
            target.written = Number.NaN;
        }
    }
}

function inlineWidth(element: HTMLElement) {
    let width = 0;
    for (const rect of element.getClientRects()) width += rect.width;
    // Client rects include transforms; the tunnel scales its items, so undo that with the layout width.
    const box = element.getBoundingClientRect().width;
    const layout = element.offsetWidth;
    return box > 0 && layout > 0 ? width * layout / box : width;
}

/**
 * The value at `at` of a monotone cubic through `keys` (Fritsch–Carlson tangents): it passes through every
 * key, never overshoots, and has no corners, so the fill neither surges nor stalls where one word meets the
 * next. 0 before the first key, the last value after the last.
 */
function monotone(keys: [number, number][], at: number) {
    const first = keys[0];
    const last = keys[keys.length - 1];
    if (at <= first[0]) return 0;
    if (at >= last[0]) return last[1];
    let index = 0;
    while (index < keys.length - 2 && at >= keys[index + 1][0]) index++;

    const slope = (i: number) => (keys[i + 1][1] - keys[i][1]) / Math.max(1e-6, keys[i + 1][0] - keys[i][0]);
    const width = (i: number) => keys[i + 1][0] - keys[i][0];
    const tangent = (i: number) => {
        if (i <= 0 || i >= keys.length - 1) return 0;
        const before = slope(i - 1);
        const after = slope(i);
        if (before <= 0 || after <= 0) return 0;
        const w1 = 2 * width(i) + width(i - 1);
        const w2 = width(i) + 2 * width(i - 1);
        return (w1 + w2) / (w1 / before + w2 / after);
    };

    const [t0, x0] = keys[index];
    const [, x1] = keys[index + 1];
    const h = Math.max(1e-6, width(index));
    const s = Math.min(1, Math.max(0, (at - t0) / h));
    const s2 = s * s;
    const s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * x0 + (s3 - 2 * s2 + s) * h * tangent(index)
        + (-2 * s3 + 3 * s2) * x1 + (s3 - s2) * h * tangent(index + 1);
}
