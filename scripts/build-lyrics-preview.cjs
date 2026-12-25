const fs = require("node:fs");
const path = require("node:path");
const sass = require("sass");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const moduleSources = {};
const evaluated = new Map();

function compileLyricsModule(file) {
    if (Object.hasOwn(moduleSources, file)) return;
    const previewExports = file === "lyricEmphasis" ? "\nexport { themes, aliases };" : "";
    const source = fs.readFileSync(path.join(root, "src/utils", file + ".ts"), "utf8");
    const { outputText } = ts.transpileModule(source + previewExports, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    moduleSources[file] = outputText;
    for (const [, dependency] of outputText.matchAll(/require\("\.\/([a-zA-Z]+)"\)/g)) {
        compileLyricsModule(dependency);
    }
}

function loadLyricsModule(file) {
    if (evaluated.has(file)) return evaluated.get(file);
    if (!Object.hasOwn(moduleSources, file)) throw new Error("Missing preview module " + file);
    const exports = {};
    evaluated.set(file, exports);
    new Function("exports", "require", moduleSources[file])(exports, dependency => loadLyricsModule(dependency.slice(2)));
    return exports;
}

const classicSamples = {
    love: ["aşk", "love"], kiss: ["öpücük", "kiss"], bleed: ["kanamak", "bleed"], pretty: ["güzel", "beautiful"],
    night: ["gece", "night"], forever: ["sonsuz", "forever"], time: ["zaman", "time"],
    goodbye: ["elveda", "goodbye"], death: ["ölüm", "death"], cops: ["polis", "police"],
    surprise: ["vay be", "wow"], disgust: ["iğrenç", "yuck"], lie: ["yalan", "lie"], baby: ["bebeğim", "baby"],
    girl: ["kız", "girl"], mine: ["benim", "mine"], person: ["ona", "you"], fire: ["ateş", "fire"],
    morning: ["şafak", "dawn"], forbidden: ["yasak", "forbidden"], permitted: ["helal", "allowed"], home: ["yuva", "home"],
    chaos: ["darmadağın", "chaos"], alone: ["yalnız", "alone"], steam: ["buhar", "steam"], harm: ["zarar", "hurt"],
    benefit: ["fayda", "benefit"], call: ["beni ara", "call me"], interval: ["mola", "take a break"],
    message: ["mesaj yaz", "text me"], friend: ["dost", "friend"], sleep: ["uyku", "sleep"],
    reassurance: ["korkma", "don’t worry"], joy: ["neşe", "joy"], magic: ["sihir", "magic"],
    impact: ["vuruş", "hit"], sad: ["hüzün", "sorrow"], absence: ["sensiz", "without you"],
    snow: ["kar", "snow"], rain: ["yağmur", "rain"], winter: ["kış", "winter"], autumn: ["hazan", "autumn"],
    spring: ["bahar", "spring"], summer: ["yaz mevsimi", "summer"], rose: ["gül", "rose"],
    violet: ["menekşe", "violet"], daisy: ["papatya", "daisy"], tulip: ["lale", "tulip"],
    blessing: ["maşallah", "blessing"], eye: ["göz", "eye"], dream: ["rüya", "dream"], cold: ["soğuk", "cold"],
    warm: ["sıcak", "warm"], blond: ["sarışın", "blond"], auburn: ["kumral", "auburn"], brunette: ["esmer", "brunette"],
    hope: ["umut", "hope"], gem: ["elmas", "diamond"], money: ["para", "money"], card: ["kredi kartı", "credit card"],
    embrace: ["sarıl bana", "hug me"], curiosity: ["merak", "curiosity"], heavy: ["ağır", "heavy"],
    light: ["hafif", "lightweight"], angel: ["melek", "angel"], rhythm: ["ritim", "rhythm"], dice: ["zar", "dice"],
    falling: ["düşmek", "falling"], poison: ["zehir", "poison"], pink: ["pembe", "pink"], blue: ["mavi", "blue"],
    red: ["kırmızı", "red"], green: ["yeşil", "green"], yellow: ["sarı", "yellow"], purple: ["mor", "purple"],
    orange: ["turuncu", "orange"], white: ["beyaz", "white"], black: ["siyah", "black"], gray: ["gri", "gray"],
    brown: ["kahverengi", "brown"], danger: ["tehlike", "danger"], price: ["bedel", "pay the price"],
    hesitation: ["tereddüt", "hesitate"], thunder: ["şimşek", "thunder"], flood: ["sel", "flood"],
    speed: ["hız", "fast"], flash: ["flaş", "flash"], hero: ["kahraman", "hero"],
    stars: ["yıldız", "star"], zero: ["sıfır", "zero"], song: ["şarkı", "song"], dance: ["dans et", "dance"],
};

compileLyricsModule("lyricEmphasis");
compileLyricsModule("lyricBursts");
const { themes, aliases, getPlainLyricEmphasis } = loadLyricsModule("lyricEmphasis");
const { lyricThemes, expandedLyricThemes: nestedExpansion } = loadLyricsModule("lyricThemes");
const expansion = nestedExpansion ?? (moduleSources.lyricExpansion && loadLyricsModule("lyricExpansion").expandedLyricThemes) ?? {};
const roundKeys = new Set(Object.keys(expansion));

function activeExamples(theme, candidates) {
    return [...new Set(candidates.filter(Boolean))].filter(word =>
        getPlainLyricEmphasis(word).some(match => match.theme === theme && match.start === 0 && match.end === word.length),
    );
}

function createRow(theme, style, turkish, english, extra) {
    const tr = activeExamples(theme, turkish);
    const en = activeExamples(theme, english);
    const other = activeExamples(theme, extra).filter(word => !tr.includes(word) && !en.includes(word));
    if (!tr.length && !en.length && !other.length) throw new Error("No playable sample for theme " + theme);
    return { theme, style, tr, en, other, expanded: roundKeys.has(theme) };
}

const rows = [
    ...Object.entries(themes).map(([theme, style]) => {
        const [tr, en] = classicSamples[theme] ?? [];
        return createRow(theme, style, [tr], [en], aliases[theme].split("|"));
    }),
    ...Object.entries(lyricThemes).map(([theme, { style, pairs, variants = [] }]) =>
        createRow(theme, style, pairs.map(pair => pair[0]), pairs.map(pair => pair[1]), variants),
    ),
];
rows.sort((left, right) => Number(right.expanded) - Number(left.expanded)
    || (left.tr[0] ?? left.en[0] ?? left.other[0]).localeCompare(right.tr[0] ?? right.en[0] ?? right.other[0], "tr"));

const component = fs.readFileSync(path.join(root, "src/components/activity/SpotifyLyrics.tsx"), "utf8");
const timing = {};
for (const field of ["wordPreviewTime", "minimumBurstMs", "minimumBurstSpacingMs"]) {
    const assignment = new RegExp("const " + field + " = (\\d+);").exec(component);
    if (!assignment) throw new Error("Preview timing source not found: " + field);
    timing[field] = Number(assignment[1]);
}

const lyricsStyles = sass.compile(path.join(root, "src/components/activity/SpotifyLyrics.module.scss"), {
    style: "compressed",
}).css;
const template = fs.readFileSync(path.join(__dirname, "lyrics-preview-template.html"), "utf8");
const encode = value => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
const browserModules = Object.entries(moduleSources).map(([name, source]) =>
    encode(name) + ": (exports, require) => {\n" + source + "\n}",
).join(",\n");
const data = "const catalog = " + encode(rows) + ";\nconst timing = " + encode(timing) + ";\n"
    + "const lyricSources = {\n" + browserModules + "\n};";
const target = path.join(root, "artifacts", "presence-lyrics-effects.html");
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, template.replace("/* LYRICS_STYLES */", () => lyricsStyles).replace("/* PREVIEW_DATA */", () => data));
console.log(path.relative(root, target) + " • " + rows.length + " playable themes • " + roundKeys.size + " additions");
