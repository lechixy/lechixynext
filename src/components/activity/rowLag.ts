// The accordion follow of the list view: when the list scrolls to the next line, the rows do not move as one
// block. Each row trails the scroll a little and springs back to its place, rows lower in the view trailing
// further and settling more slowly, so the lines below the sung one close up one after another.

/** How much of each scroll step the row at the bottom of the view skips; the row at the top skips none. */
const TRAIL = 0.9;
/** The furthest a row trails, as a share of the view's height. */
const MOST_SHARE = 0.28;
/** The spring of the top row (stiffness, damping per unit mass). Lower rows keep its damping ratio at a lower
 * natural frequency, by up to STAGGER, so they settle later. */
const STIFFNESS = 210;
const DAMPING = 22;
const STAGGER = 0.35;
/** A row this close to its place, moving this slowly, is at rest. */
const REST_PX = 0.05;
const REST_SPEED = 2;

/** `along` is where the row sat when it was last dragged, read then so a frame of the spring reads no layout. */
type Drift = { position: number; velocity: number; along: number };

export class RowLag {
    private drifts = new Map<HTMLElement, Drift>();

    /** Trails the rows of `list` in `view` behind a scroll by `step` pixels (positive: scrolling down). */
    drag(view: HTMLElement, list: HTMLElement, step: number) {
        if (!step) return;
        const height = view.clientHeight;
        if (height <= 0) return;
        const most = height * MOST_SHARE;
        for (const row of this.rowsInView(view, list)) {
            const along = this.along(view, row, step > 0);
            const drift = this.drifts.get(row) ?? { position: 0, velocity: 0, along };
            drift.along = along;
            drift.position = Math.min(most, Math.max(-most, drift.position + step * TRAIL * along));
            this.drifts.set(row, drift);
        }
    }

    /** Springs every trailing row `dt` ms toward its place and draws it there. */
    step(dt: number) {
        if (!this.drifts.size) return;
        let remaining = Math.min(64, dt) / 1000;
        // Small fixed steps keep the spring stable on a slow frame.
        while (remaining > 0) {
            const h = Math.min(remaining, 1 / 120);
            remaining -= h;
            for (const drift of this.drifts.values()) {
                const frequency = 1 - STAGGER * drift.along;
                const stiffness = STIFFNESS * frequency * frequency;
                const damping = DAMPING * frequency;
                drift.velocity += (-stiffness * drift.position - damping * drift.velocity) * h;
                drift.position += drift.velocity * h;
            }
        }
        for (const [row, drift] of this.drifts) {
            if (Math.abs(drift.position) < REST_PX && Math.abs(drift.velocity) < REST_SPEED) {
                this.drifts.delete(row);
                row.style.removeProperty("translate");
            } else {
                row.style.translate = `0 ${drift.position.toFixed(2)}px`;
            }
        }
    }

    /** Puts every row back in place at once, as after a jump or when the list is taken down. */
    reset() {
        for (const row of this.drifts.keys()) row.style.removeProperty("translate");
        this.drifts.clear();
    }

    /** How far down the view a row sits, 0 at the top and 1 at the bottom; reversed when scrolling up. */
    private along(view: HTMLElement, row: HTMLElement, downward: boolean) {
        const top = row.offsetTop - view.scrollTop;
        const along = Math.min(1, Math.max(0, top / Math.max(1, view.clientHeight)));
        return downward ? along : 1 - along;
    }

    private rowsInView(view: HTMLElement, list: HTMLElement) {
        const top = view.scrollTop - view.clientHeight * 0.25;
        const bottom = view.scrollTop + view.clientHeight * 1.25;
        const rows: HTMLElement[] = [];
        for (const child of list.children) {
            const row = child as HTMLElement;
            if (row.offsetTop + row.offsetHeight >= top && row.offsetTop <= bottom) rows.push(row);
        }
        return rows;
    }
}
