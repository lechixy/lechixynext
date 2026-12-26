// Exports the lyric theme data and reference outputs of the emphasis engine for the Lyri Android app.
// Usage: node scripts/export-lyric-themes.cjs --out <path to the Lyri repository>
// Writes app/src/main/assets/lyric-themes.json and app/src/test/resources/lyric-emphasis-golden.json there.
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");

// Same loading method as build-lyrics-preview.cjs: transpile each module and evaluate it with a tiny require.
const moduleSources = {};
const evaluated = new Map();
const internalExports = {
    lyricEmphasis: "\nexport { themes, aliases, turkishNouns, legacyNounPhrases, turkishVerbs, normalize, spelling,"
        + " keywordSpelling, wordTokens, verbForms, harmony, matches };",
};

function compileLyricsModule(file) {
    if (Object.hasOwn(moduleSources, file)) return;
    const source = fs.readFileSync(path.join(root, "src/utils", file + ".ts"), "utf8");
    const { outputText } = ts.transpileModule(source + (internalExports[file] ?? ""), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    moduleSources[file] = outputText;
    for (const [, dependency] of outputText.matchAll(/require\("\.\/([a-zA-Z]+)"\)/g)) compileLyricsModule(dependency);
}

function loadLyricsModule(file) {
    if (evaluated.has(file)) return evaluated.get(file);
    const exports = {};
    evaluated.set(file, exports);
    new Function("exports", "require", moduleSources[file])(exports, dependency => loadLyricsModule(dependency.slice(2)));
    return exports;
}

compileLyricsModule("lyricEmphasis");
const emphasis = loadLyricsModule("lyricEmphasis");
const { lyricThemes } = loadLyricsModule("lyricThemes");
const { expandedLyricThemes } = loadLyricsModule("lyricExpansion");

// Group names come from the "// Heading" comments above each theme in lyricThemes.ts.
function groupsFromSource(file) {
    const groups = new Map();
    let group;
    for (const line of fs.readFileSync(path.join(root, "src/utils", file), "utf8").split(/\r?\n/)) {
        const heading = /^ {4}\/\/ (.+)$/.exec(line);
        if (heading) group = heading[1].trim();
        const key = /^ {4}([A-Za-z0-9_]+): \{/.exec(line);
        if (key && group) groups.set(key[1], group);
    }
    return groups;
}
const groups = groupsFromSource("lyricThemes.ts");
const expandedKeys = new Set(Object.keys(expandedLyricThemes));

const themes = [];
for (const [id, style] of Object.entries(emphasis.themes)) {
    themes.push({ id, group: "Classic", style, particles: true, aliases: emphasis.aliases[id] });
}
for (const [id, entry] of Object.entries(lyricThemes)) {
    themes.push({
        id,
        group: expandedKeys.has(id) ? "Expanded" : groups.get(id) ?? "Expanded",
        style: entry.style,
        particles: entry.particles !== false,
        pairs: entry.pairs,
        variants: entry.variants,
        nouns: entry.nouns,
        verbs: entry.verbs,
        nounPhrases: entry.nounPhrases,
    });
}
// lyricEmphasis appends every theme's own nouns and verbs to these lists at load time; export only its built-in
// entries so the app does not add the themes' words twice.
const builtIn = (list, field) => list.slice(0, list.length - Object.values(lyricThemes).filter(entry => entry[field]).length);
const catalog = {
    themes,
    turkishNouns: builtIn(emphasis.turkishNouns, "nouns"),
    legacyNounPhrases: emphasis.legacyNounPhrases,
    turkishVerbs: builtIn(emphasis.turkishVerbs, "verbs"),
};

/** The lyric themes as data, as build-lyrics-effects.cjs publishes them. */
exports.lyricCatalog = () => JSON.parse(JSON.stringify(catalog));

if (require.main === module) exportForApp();

function exportForApp() {
const outIndex = process.argv.indexOf("--out");
if (outIndex < 0 || !process.argv[outIndex + 1]) throw new Error("Pass --out <Lyri repository path>");
const out = path.resolve(process.argv[outIndex + 1]);

// Reference lines: every theme's own words alone and inside a sentence, Turkish suffix cases and awkward characters.
const lines = new Set();
for (const theme of themes) {
    const phrases = [...(theme.aliases?.split("|") ?? []).slice(0, 2), ...(theme.pairs?.[0] ?? []), ...(theme.variants ?? []).slice(0, 2)];
    for (const phrase of phrases) {
        lines.add(phrase);
        lines.add(`bu gece ${phrase} diyorum`);
        lines.add(`I keep saying ${phrase} tonight`);
    }
}
for (const line of [
    "özlüyom seni", "seviyo’m", "seviyo'm seni", "kalbime dokundun", "gözlerinden öperim", "yanıyorum yanıyorum",
    "sensiz olmaz", "beni ara gece", "aşkım, gel", "aşk’ım", "Aşkkk", "loooove you", "Kalbim, kalbim", "ÖZLEDİM",
    "İstanbul’da kar yağıyor", "geri dön bana", "uyuyamıyorum", "mesaj atmadın", "ateşe düştüm", "love me?",
    "🔥 aşkım 🔥", "you’re my 💙 baby", "çiçek 🌹 gül", "café love", "naïve heart breaks", "e\u0301 love",
    "Bur'dan manzara farklı, sen suçlu, ben haklı",
    "suçluyum ama haklısın",
    "gülüyor bana, gülüyorsun",
    "sana iltimas bitmez",
    "yak söndür, söndü ateşim, söndüm ben",
    "Sağ olsun canın, eş dost sağ olsun",
    "pervaneyim etrafında",
    "İstanbul'da",
    "İSTANBUL ÎSTANBUL İstânbul’a ISTANBUL",
    "rastgele birine rastlamadım",
    "kabul ettim, itirazım var",
    "zafere giden yol",
    "ne sözler söyledin, sözlerine kandım",
    "gel, geeel, kendine gel",
    "gülüm, güllerim, gülün dikeni, gülümse",
    "swimmin' against the tide again and again",
    "stop ignoring me, görmezden geliyorsun beni",
    "poppin' bottles, luckily you're holding on",
    "pedalling, pulling me closer, beni kendine çekiyorsun",
    "yine yeniden, burning and hurting, goin' down",
    "bisikletim, yüzüyorum, neyse ki geldin",
    "ihtimal, ihtimaller, ihtimallerde, olasılığı", "yaşıyor, yaşıyoruz, yaşlı", "hatırla, hatırlat bana, remember me",
    "noksan bir şey, eksiğim", "eteği belinde, mini eteğin, sarısan", "lele lele, leleee yar", "ayyy vayyy, ayy vayy be, vaay dedi",
    "yaandım anam, aşkımm benim, saat kaç, şiir gibi, kanaat ettim", "I feel good, been so cool, off the hook, will tell", "öppp, gellll, vaaayyy, oyyy",
    "", "   ", "...", "la la la",
]) lines.add(line);
const sampleLines = [...lines];

const tokenFields = token => [token.word, token.spelling, token.expanded, token.start, token.end];
const words = sampleLines.flatMap(line => line.split(/\s+/)).filter(Boolean);
const verbRoots = new Set([
    ...emphasis.turkishVerbs.flatMap(([, roots]) => roots.split(" ")),
    ...themes.flatMap(theme => theme.verbs?.split(" ") ?? []),
]);
const nounRoots = new Set([
    ...emphasis.turkishNouns.flatMap(([, roots]) => roots.split(" ")),
    ...themes.flatMap(theme => theme.nouns?.split(" ") ?? []),
]);

function timedLine(text, startMs) {
    const parts = text.match(/\S+\s*/g) ?? [];
    return {
        text, startMs, endMs: startMs + parts.length * 400 + 200,
        words: parts.map((part, index) => ({ text: part, startMs: startMs + index * 400, endMs: startMs + (index + 1) * 400 })),
    };
}
const cueLines = sampleLines.filter(line => line.trim()).flatMap((text, index) => {
    if (index % 3 === 0) return [timedLine(text, 10_000)];
    if (index % 3 === 1) return [{ text, startMs: 10_000, endMs: 13_000 }];
    return [{ text, startMs: 10_000, endMs: null }];
});
const jsonEnd = value => (Number.isFinite(value) ? Math.round(value) : null);

const golden = {
    normalize: [...new Set(words)].map(word => [word, emphasis.normalize(word), emphasis.spelling(word), emphasis.keywordSpelling(word)]),
    tokens: sampleLines.map(line => [line, emphasis.wordTokens(line).map(tokenFields)]),
    verbForms: [...verbRoots].filter(Boolean).map(root => {
        const { forms, nominals } = emphasis.verbForms(root);
        return [root, [...forms], [...nominals]];
    }),
    harmony: [...nounRoots, ...verbRoots].filter(Boolean).map(root => [root, emphasis.harmony(root).low, emphasis.harmony(root).high]),
    highlights: sampleLines.map(line => {
        const { highlights, count } = emphasis.matches(line);
        return [line, count, highlights.map(h => [h.start, h.end, h.theme, h.first, h.last, h.stretch])];
    }),
    cues: cueLines.map(line => {
        const input = { ...line, endMs: line.endMs ?? Infinity };
        const { cues } = emphasis.prepareLyricEmphasis(input);
        return { line, cues: cues.map(c => [c.start, c.end, c.theme, jsonEnd(c.startMs), jsonEnd(c.endMs), c.automatic, c.particles]) };
    }),
};

function write(relative, value) {
    const file = path.join(out, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(value) + "\n");
    console.log("wrote " + file);
}
write("app/src/main/assets/lyric-themes.json", catalog);
write("app/src/test/resources/lyric-themes.json", catalog);
write("app/src/test/resources/lyric-emphasis-golden.json", golden);
console.log(`${themes.length} themes, ${sampleLines.length} sample lines, ${cueLines.length} cue lines`);
}
