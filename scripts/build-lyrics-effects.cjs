// Publishes the lyric themes and their motions as one file, public/lyrics/effects.json. The Lyri app downloads it when it
// starts, so a theme or motion added here shows up there too, without a new version of the app.
// Usage: yarn effects [browser executable]
// The motions are measured by a real browser (Chrome or Edge) from the site's own stylesheet. `yarn build` passes
// --deploy: it refreshes the themes, keeps the motions last measured, and never fails the build.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");
const { lyricCatalog } = require("./export-lyric-themes.cjs");

const root = path.resolve(__dirname, "..");
const out = path.join(root, "public/lyrics/effects.json");
const deploy = process.argv.includes("--deploy");
/** Raise it only when an older app could not read the file any more. */
const VERSION = 1;

const activity = path.join(root, "src/components/activity");
const styles = ["SpotifyLyrics.module.scss", "_lyricScenes.scss", "_lyricLetters.scss"].map(file => fs.readFileSync(path.join(activity, file), "utf8").replace(/\r\n/g, "\n"));
const styleHash = crypto.createHash("sha256").update(styles.join("\0")).digest("hex").slice(0, 16);

function build() {
    const catalog = lyricCatalog();
    const old = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : null;
    const used = field => [...new Set(catalog.themes.map(theme => theme.style[field]).filter(Boolean))].sort();
    const written = (mixin, text) => [...text.matchAll(new RegExp(`@include ${mixin}\\("(\\w+)"`, "g"))].map(match => match[1]);
    // Every motion a theme names, and every drawing and letter motion there is, so a theme can pick any of them later.
    const motions = ["", ...new Set([...used("motion"), ...written("scene", styles[1])])].sort();
    const letters = written("letters", styles[2]).sort();
    const missing = used("letters").filter(name => !letters.includes(name));
    if (missing.length) throw new Error(`No such letter motion: ${missing.join(", ")}`);

    const fresh = old && old.styles === styleHash && motions.every(name => old.motions[name || "default"]) && letters.every(name => old.letters[name]);
    let measured = fresh ? { motions: old.motions, letters: old.letters } : null;
    if (!measured && deploy) {
        console.warn("effects.json: the lyric styles changed since the motions were measured; run `yarn effects` and commit the file");
        measured = old && { motions: old.motions, letters: old.letters };
    }
    measured ??= measure(motions, letters);
    if (!measured) return;
    const content = { version: VERSION, styles: styleHash, themes: catalog, ...measured };
    // The date is the version the app compares, so it only moves when something changed.
    const { updated, ...previous } = old ?? {};
    const same = JSON.stringify(previous) === JSON.stringify(content);
    const result = { updated: same ? updated : new Date().toISOString(), ...content };
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(result) + "\n");
    console.log(`${path.relative(root, out)} • ${catalog.themes.length} themes • ${motions.length} symbol motions • ${letters.length} letter motions • ${same ? "unchanged" : "updated"}`);
}

function measure(motions, letters) {
const browser = process.argv.slice(2).find(argument => !argument.startsWith("--")) ?? [
    "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find(candidate => fs.existsSync(candidate));
if (!browser) throw new Error("No Chrome or Edge found; pass its path");
const css = require("sass").compile(path.join(activity, "SpotifyLyrics.module.scss")).css;

// Marker colours: the computed styles name the theme's colours, which the app fills in.
const markers = { start: [1, 0, 0], mid: [2, 0, 0], end: [3, 0, 0] };
const rgb = ([r, g, b]) => `rgb(${r}, ${g}, ${b})`;
const EM = 100;
const BASE = { direction: 1, width: 1000, height: 200, glyph: "", burst: 10000 };
// Each variant changes one input, which shows how a value depends on it.
const variants = { base: {}, direction: { direction: -1 }, size: { width: 2000, height: 500 }, glyph: { glyph: "WWW" }, burst: { burst: 100 } };
// The same for letters: each case sets one of the letter's own values, and "all" checks that a pose is the sum of them.
const inputs = { out: ["--letter-out", ""], step: ["--letter-step", ""], edge: ["--letter-edge", ""], along: ["--letter-along", ""], side: ["--letter-side", ""],
    chance: ["--letter-chance", ""], x: ["--burst-x", "em"], y: ["--burst-y", "em"], spin: ["--burst-spin", "deg"] };
const cases = { none: {}, ...Object.fromEntries(Object.keys(inputs).map(name => [name, { [name]: 1 }])), all: { out: 0.5, step: 1.5, edge: 0.4, along: 0.3, side: -1, chance: 0.7, x: 0.6, y: -0.8, spin: 40 }, burst: {} };
const lettersPage = letters.flatMap(letter => Object.entries(cases).map(([name, values]) => ({ letter, name, values, burst: name === "burst" ? 2000 : 1000 })));
const boxes = motions.flatMap(motion => Object.entries(variants).map(([variant, change]) => ({ motion, variant, ...BASE, ...change })));

// The attribute is on the line too: the stylesheet animates the envelope only inside an element that has it.
const page = `<!doctype html><meta charset="utf-8"><style>${css}
body { margin: 0; font-size: ${EM}px } .line { font-size: ${EM}px !important; line-height: 1 !important }
</style><div class="panel" style="display:block;height:auto">${boxes.map(({ motion, direction, width, height, glyph, burst }, index) => `
<div class="line" aria-current="true" ${motion ? `data-symbol-motion="${motion}"` : ""}><span class="emphasis" id="b${index}" ${motion ? `data-symbol-motion="${motion}"` : ""} data-emphasis-active="true" data-emphasis-burst="true"
style="display:block;width:${width}px;height:${height}px;--meaning-start:${rgb(markers.start)};--meaning-middle:${rgb(markers.mid)};--meaning-end:${rgb(markers.end)};--meaning-symbol-first:'A${glyph}';--meaning-symbol-second:'B${glyph}';--meaning-direction:${direction};--meaning-burst-time:${burst}ms;--meaning-onset-time:${burst}ms"><span class="emphasisSymbols"></span></span></div>`).join("")}${lettersPage.map(({ letter, values, burst }, index) => `
<div class="line" aria-current="true"><span class="emphasis" data-letter-motion="${letter}" data-emphasis-active="true" data-emphasis-burst="true" style="--meaning-end:${rgb(markers.end)};--meaning-burst-time:${burst}ms"><span class="letter" id="l${index}"
style="display:inline-block;width:100px;height:100px;${Object.entries(inputs).map(([name, [property, unit]]) => `${property}:${values[name] ?? 0}${unit}`).join(";")};--burst-delay:calc(var(--letter-chance) * 40ms)">A</span></span></div>`).join("")}</div>
<pre id="out"></pre><script>
const wanted = ["content","display","position","left","top","width","height","color","fontSize","fontWeight","fontFamily","textShadow","opacity","boxSizing","translate","scale","transformOrigin","zIndex","overflowX","clipPath","maskImage","filter",
"backgroundColor","backgroundImage","backgroundSize","backgroundPosition","backgroundRepeat","boxShadow","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderTopStyle","borderRightStyle","borderBottomStyle","borderLeftStyle","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor",
"borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius","animationName","animationDuration","animationDelay","animationTimingFunction","animationDirection"];
const read = (element, pseudo) => { const style = getComputedStyle(element, pseudo); return Object.fromEntries(wanted.map(name => [name, style[name]])); };
const animations = document.getAnimations();
const result = ${JSON.stringify(boxes)}.map((box, index) => {
    const element = document.querySelector("#b" + index + " > .emphasisSymbols");
    const frames = pseudo => animations.filter(a => a.effect.target === element && (a.effect.pseudoElement ?? null) === pseudo)
        .map(a => a.effect.getKeyframes().map(({ computedOffset, offset, easing, composite, ...rest }) => ({ offset: computedOffset, easing, ...rest })))[0] ?? null;
    animations.filter(a => a.effect.target === element).forEach(a => { a.pause(); a.currentTime = 0; });
    return { ...box, container: { ...read(element), frames: frames(null) }, before: { ...read(element, "::before"), frames: frames("::before") }, after: { ...read(element, "::after"), frames: frames("::after") } };
});
const letters = ${JSON.stringify(lettersPage)}.map((entry, index) => {
    const element = document.querySelector("#l" + index), style = getComputedStyle(element);
    const animation = animations.find(a => a.effect.target === element);
    return { ...entry, duration: style.animationDuration, delay: style.animationDelay, origin: style.transformOrigin,
        frames: animation.effect.getKeyframes().filter(frame => frame.transform).map(({ computedOffset, easing, transform, opacity, filter }) => ({ at: computedOffset, easing, transform, opacity, filter })) };
});
document.querySelector("#out").textContent = btoa(unescape(encodeURIComponent(JSON.stringify({ result, letters }))));
</script>`;
const work = fs.mkdtempSync(path.join(os.tmpdir(), "lyric-motions-"));
const html = path.join(work, "motions.html");
fs.writeFileSync(html, page);
const dom = execFileSync(browser, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${path.join(work, "profile")}`, "--dump-dom", `file:///${html.replace(/\\/g, "/")}`], { encoding: "utf8", maxBuffer: 1 << 28, timeout: 120000, stdio: ["ignore", "pipe", "ignore"] });
fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
const { result: raw, letters: rawLetters } = JSON.parse(Buffer.from(/<pre id="out">([^<]+)</.exec(dom)[1], "base64").toString("utf8"));

const round = value => Number(value.toFixed(5));
const px = text => { const value = Number.parseFloat(text); if (!/px$|^0$/.test(text)) throw new Error(`Not a pixel length: ${text}`); return value; };
/** A CSS length as [fraction of the box, em of the line, dp]. The stylesheet's hairlines (1px) stay one dp. */
function length(text) {
    const parts = text.replace(/^calc\((.*)\)$/, "$1").match(/[+-]?\s*[\d.]+(?:px|%)?/g);
    const result = [0, 0, 0];
    for (const part of parts) {
        const clean = part.replace(/\s+/g, "");
        const value = Number.parseFloat(clean);
        if (clean.endsWith("%")) result[0] += value / 100;
        else if (Math.abs(value) === 1) result[2] += value;
        else result[1] += value / EM;
    }
    return result.map(round);
}
/** Splits at top-level separators, leaving parentheses whole. */
function split(text, separator = ",") {
    const parts = [""];
    let depth = 0;
    for (const char of text) {
        if (char === "(") depth++;
        if (char === ")") depth--;
        if (depth === 0 && char === separator) parts.push("");
        else parts[parts.length - 1] += char;
    }
    return parts.map(part => part.trim()).filter(Boolean);
}
const COLOR = /^(?:rgba?|color|oklab)\([^)]*\)/;
/** "s", "m" and "e" name the theme's start, middle and end colours; "e*0.4" is one at an opacity; "#aarrggbb" is fixed. */
function color(text) {
    if (text.startsWith("oklab")) return "e~1f192a~0.65"; // The envelope's paper: color-mix(in oklab, end 65%, #1f192a).
    const numbers = text.match(/[\d.]+/g).map(Number);
    const [r, g, b] = text.startsWith("color") ? numbers.map(value => Math.round(value * 255)) : numbers;
    const alpha = numbers[3] ?? 1;
    const marker = Object.entries(markers).find(([, value]) => value[0] === r && g === 0 && b === 0)?.[0];
    if (marker) return marker[0] + (alpha === 1 ? "" : `*${round(alpha)}`);
    return "#" + [Math.round(alpha * 255), r, g, b].map(value => value.toString(16).padStart(2, "0")).join("");
}
const isZero = value => value.every(part => part === 0);

function gradient(text) {
    const [, type, body] = /^((?:repeating-)?(?:linear|radial|conic)-gradient)\((.*)\)$/s.exec(text);
    const args = split(body);
    const layer = { type: type.replace("repeating-", "").replace("-gradient", ""), repeating: type.startsWith("repeating") || undefined };
    if (!COLOR.test(args[0])) {
        const head = args.shift();
        if (/deg/.test(head)) layer.angle = Number.parseFloat(/(-?[\d.]+)deg/.exec(head)[1]);
        const corner = /^to (left|right) top$/.exec(head) ?? /^to top (left|right)$/.exec(head);
        if (corner) layer.corner = corner[1];
        const side = /^to (top|right|bottom|left)$/.exec(head);
        if (side) layer.angle = { top: 0, right: 90, bottom: 180, left: 270 }[side[1]];
        if (layer.type === "linear" && layer.angle === undefined && !layer.corner) throw new Error(`Unknown gradient direction: ${head}`);
        if (layer.type === "radial") {
            if (/circle/.test(head)) layer.circle = true;
            if (/closest-side/.test(head)) layer.closestSide = true;
            const at = / ?at (\S+) (\S+)$/.exec(head);
            if (at) layer.at = [at[1], at[2]].map(value => length(value)[0]);
        }
    } else if (layer.type === "linear") layer.angle = 180;
    layer.stops = args.map(stop => {
        const [found] = COLOR.exec(stop);
        const place = stop.slice(found.length).trim();
        return place ? { color: color(found), at: length(place) } : { color: color(found) };
    });
    return layer;
}
function layers(style) {
    if (style.backgroundImage === "none") return style.backgroundColor === "rgba(0, 0, 0, 0)" ? undefined : [{ type: "solid", stops: [{ color: color(style.backgroundColor) }] }];
    const sizes = split(style.backgroundSize), places = split(style.backgroundPosition), repeats = split(style.backgroundRepeat);
    return split(style.backgroundImage).map((image, index) => {
        const layer = gradient(image);
        if (sizes[index] !== "auto") {
            layer.size = sizes[index].split(" ").map(length);
            layer.place = places[index].split(" ").map(value => length(value)[0]);
            layer.tileX = repeats[index] === "repeat-x" || undefined;
        }
        return layer;
    });
}
const shadows = text => text === "none" ? undefined : split(text).map(shadow => {
    const [found] = COLOR.exec(shadow);
    const [x, y, blur, spread = 0] = shadow.slice(found.length).match(/-?[\d.]+px/g).map(value => round(Number.parseFloat(value) / EM));
    return { color: color(found), x: x || undefined, y: y || undefined, blur, spread: spread || undefined };
});

/** One transform function as its name and numbers: lengths as [fraction, em, direction × fraction, direction × em], angles in degrees. */
function operations(text, mirrored) {
    if (!text || text === "none") return [];
    const parse = value => split(value.replace(/\)\s+(?=[a-z])/gi, ")|"), "|").map(item => /^([a-zA-Z]+)\((.*)\)$/s.exec(item));
    const other = parse(mirrored);
    return parse(text).map(([, name, body], index) => {
        const args = split(body), mirror = split(other[index][2]);
        const move = value => {
            const [a, b] = [args[value], mirror[value]].map(item => { const [fraction, em, dp] = length(item ?? "0"); return [fraction, em + dp / EM]; });
            return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[0] - b[0]) / 2, (a[1] - b[1]) / 2].map(round);
        };
        const number = value => round(Number.parseFloat(args[value]));
        switch (name) {
            case "translate": return { op: "translate", v: [...move(0), ...move(1)] };
            case "translateX": return { op: "translate", v: [...move(0), 0, 0, 0, 0] };
            case "scale": return { op: "scale", v: [number(0), number(args.length > 1 ? 1 : 0)] };
            case "scaleX": return { op: "scale", v: [number(0), 1] };
            case "scaleY": return { op: "scale", v: [1, number(0)] };
            case "perspective": return { op: "perspective", v: [round(px(args[0]) / EM)] };
            case "rotate": case "rotateX": case "rotateY": case "skewX": case "skewY": return { op: name, v: [number(0)] };
            default: throw new Error(`Unknown transform ${name}`);
        }
    });
}
function animation(part, { base, direction, burst }) {
    const style = base[part];
    if (!style.frames) return undefined;
    const seconds = text => Number.parseFloat(text) * 1000;
    const delay = seconds(style.animationDelay), share = seconds(burst[part].animationDelay) / 100;
    if (new Set(style.frames.map(frame => frame.easing)).size > 1) throw new Error("Easing varies between keyframes");
    const keys = (name, value) => style.frames.flatMap((frame, index) => frame[name] === undefined ? [] : [{ at: frame.offset, ...value(frame[name], index) }]);
    const blur = keys("filter", value => ({ v: value === "none" ? 0 : Number.parseFloat(/blur\(([\d.]+)px\)/.exec(value)[1]) }));
    return {
        duration: round(seconds(style.animationDuration) / 10000),
        delay: share ? round(share) : undefined,
        delayCap: share && Math.abs(delay - share * 10000) > 1 ? round(delay) : undefined,
        reverse: style.animationDirection === "reverse" || undefined,
        easing: style.frames[0].easing,
        opacity: keys("opacity", value => ({ v: Number(value) })),
        transform: keys("transform", (value, index) => ({ v: operations(value, direction[part].frames[index].transform) })),
        blur: blur.length ? blur : undefined,
    };
}
/** A size or place in the emphasis box, from its values in boxes of two sizes: [fraction, em]. */
function relative(name, part, { base, size }, side) {
    const a = px(base[part][name]), b = px(size[part][name]);
    const fraction = (b - a) / (side === "x" ? 1000 : 300);
    return [round(fraction), round((a - fraction * (side === "x" ? 1000 : 200)) / EM), 0];
}
const originOf = style => {
    const [x, y] = style.transformOrigin.split(" ").map(px);
    const w = px(style.width) + (style.boxSizing === "border-box" ? 0 : px(style.borderLeftWidth) + px(style.borderRightWidth));
    const h = px(style.height) + (style.boxSizing === "border-box" ? 0 : px(style.borderTopWidth) + px(style.borderBottomWidth));
    return [w ? x / w : 0.5, h ? y / h : 0.5].map(value => Math.round(value * 1000) / 1000);
};
function pseudo(part, all) {
    const style = all.base[part];
    if (style.display === "none" || style.content === "none") return undefined;
    if (px(style.left) || px(style.top)) throw new Error("A symbol does not start at its container's corner");
    const auto = style.width !== all.glyph[part].width;
    const sides = ["Top", "Right", "Bottom", "Left"];
    const borders = sides.map(side => style[`border${side}Style`] === "none" ? null : {
        width: length(style[`border${side}Width`]), color: color(style[`border${side}Color`]), dashed: style[`border${side}Style`] === "dashed" || undefined,
    });
    const radius = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"].map(corner => length(style[`border${corner}Radius`]));
    const origin = originOf(style);
    return {
        glyph: style.content !== '""',
        color: color(style.color), size: round(px(style.fontSize) / EM), weight: Number(style.fontWeight), serif: /serif$/.test(style.fontFamily) && !/sans-serif$/.test(style.fontFamily) || undefined,
        width: auto ? undefined : relative("width", part, all, "x"), height: auto ? undefined : relative("height", part, all, "y"),
        borderBox: style.boxSizing === "border-box" || undefined, centred: style.display === "grid" || undefined,
        radius: radius.every(isZero) ? undefined : radius, borders: borders.some(Boolean) ? borders : undefined,
        layers: layers(style), shadows: shadows(style.boxShadow), textShadows: shadows(style.textShadow),
        clip: style.clipPath === "none" ? undefined : split(/^polygon\((.*)\)$/.exec(style.clipPath)[1]).map(point => point.split(" ").map(value => length(value)[0])),
        mask: style.maskImage === "none" ? undefined : gradient(style.maskImage),
        origin: origin[0] === 0.5 && origin[1] === 0.5 ? undefined : origin,
        shift: style.translate === "none" ? undefined : style.translate.split(" ").map(value => length(value)[0]),
        opacity: Number(style.opacity), animation: animation(part, all),
    };
}
function container(all, motion) {
    const style = all.base.container;
    const box = {
        x: relative("left", "container", all, "x"), y: relative("top", "container", all, "y"),
        width: relative("width", "container", all, "x"), height: relative("height", "container", all, "y"),
        scale: style.scale === "none" ? 1 : Number(style.scale),
        shift: style.translate === "none" ? undefined : length(style.translate.split(" ")[0])[0],
        onTop: style.zIndex === "1" || undefined, clip: style.overflowX === "hidden" || undefined,
        mask: style.maskImage === "none" ? undefined : gradient(style.maskImage),
        glow: style.filter === "none" ? undefined : shadows(/^drop-shadow\((.*)\)$/.exec(style.filter)[1])[0],
        opacity: Number(style.opacity), animation: animation("container", all),
    };
    // The river spans the word plus 0.48em on each side, at most 8em, centred; the browser's boxes here are wider than that.
    if (motion === "riverFlow") Object.assign(box, { x: [0, -0.48, 0], width: [1, 0.96, 0], maxWidth: 8 });
    return box;
}
const sheet = Object.fromEntries(motions.map(motion => {
    const all = Object.fromEntries(raw.filter(entry => entry.motion === motion).map(entry => [entry.variant, entry]));
    const parts = { box: container(all, motion), before: pseudo("before", all), after: pseudo("after", all) };
    if (motion === "riverFlow") parts.before.width = parts.after.width = [1, 0, 0]; // 100% of its container.
    return [motion || "default", parts];
}));

/** A letter's pose as numbers: em, degrees, shares. */
function pose(frame) {
    const rest = { x: 0, y: 0, turn: 0, skew: 0, sx: 1, sy: 1, alpha: frame.opacity === undefined ? 1 : Number(frame.opacity), glow: 0 };
    if (frame.transform && frame.transform !== "none") {
        const found = /^translate\((.+?)(?:, (.+?))?\) rotate\((.+?)deg\) skewX\((.+?)deg\) scale\((.+?)(?:, (.+?))?\)$/.exec(frame.transform);
        if (!found) throw new Error(`Letter poses must use the pose mixin: ${frame.transform}`);
        Object.assign(rest, { x: px(found[1]) / EM, y: px(found[2] ?? "0") / EM, turn: Number(found[3]), skew: Number(found[4]), sx: Number(found[5]), sy: Number(found[6] ?? found[5]) });
    }
    const glow = /color\(srgb [\d.e-]+ [\d.e-]+ [\d.e-]+(?: \/ ([\d.]+))?\)|rgba?\(\d+, \d+, \d+(?:, ([\d.]+))?\)/.exec(frame.filter ?? "");
    if (glow) rest.glow = Number(glow[1] ?? glow[2] ?? 1);
    return rest;
}
const letterSheet = Object.fromEntries(letters.map(letter => {
    const all = Object.fromEntries(rawLetters.filter(entry => entry.letter === letter).map(entry => [entry.name, entry]));
    const ms = text => Number.parseFloat(text) * (text.endsWith("ms") ? 1 : 1000);
    /** `read` of every case as { base, input: factor }: a number alone when no input matters. */
    const sum = (read, what) => {
        const base = read(all.none), terms = { base: round(base) };
        for (const name of Object.keys(inputs)) if (Math.abs(read(all[name]) - base) > 1e-4) terms[name] = round(read(all[name]) - base);
        const expected = Object.entries(cases.all).reduce((total, [name, value]) => total + (terms[name] ?? 0) * value, terms.base);
        if (Math.abs(expected - read(all.all)) > 0.02 * Math.max(1, Math.abs(expected))) throw new Error(`${letter}: ${what} is not a sum of the letter's values`);
        if (Object.keys(terms).length > 1 && terms.base === 0) delete terms.base;
        return Object.keys(terms).length === 1 && "base" in terms ? terms.base : terms;
    };
    const share = (ms(all.burst.duration) - ms(all.none.duration)) / 1000;
    const [ox, oy] = all.none.origin.split(" ").map(px);
    return [letter, {
        share: round(share), extra: round(ms(all.none.duration) - share * 1000), delay: sum(entry => ms(entry.delay), "the delay"),
        origin: [ox / 100, oy / 100].map(round),
        keys: all.none.frames.map((frame, index) => ({
            at: frame.at, ease: frame.easing,
            ...Object.fromEntries(Object.keys(pose(frame)).map(field => [field, sum(entry => pose(entry.frames[index])[field], `${field} at ${frame.at}`)])
                .filter(([field, value]) => value !== (field === "sx" || field === "sy" || field === "alpha" ? 1 : 0))),
        })),
    }];
}));
return { motions: sheet, letters: letterSheet };
}

try {
    build();
} catch (error) {
    if (!deploy) throw error;
    console.warn(`effects.json was not refreshed: ${error.message}`);
}
