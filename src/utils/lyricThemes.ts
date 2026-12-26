import { expandedLyricThemes } from "./lyricExpansion";

export { expandedLyricThemes };

type SymbolMotion = "converge" | "split" | "interrupted" | "wave" | "pulse" | "beat" | "trace" | "contract" |
    "ripple" | "sweep" | "scan" | "orbit" | "spin" | "steady" | "frame" | "mirage" | "fade" |
    "knot" | "unravel" | "flutter" | "hinge" | "envelope" | "steps" | "drop" | "glimmer" | "ink" | "numeral" | "radiance" |
    "flame" | "frost" | "footsteps" | "headlights" | "lift" | "crescent" | "gloss" | "halo" | "embers" |
    "shards" | "submerge" | "electric" | "rebirth" | "sprout" | "pluck" | "iris" | "facets" | "interference" |
    "gravity" | "spiral" | "stitch" | "terrain" | "riverFlow" |
    "drizzle" | "pageTurn" | "bars" | "boxOpen" | "giftBox" | "chalk" | "lossFade" | "sailFlag" |
    "voiceWave" | "eraseSweep" | "dawnLight" | "connector" | "calligraphy" |
    // Drawn in _lyricScenes.scss.
    "heart" | "kiss" | "moonrise" | "petalFall" | "downpour" | "snowfall" | "clock" | "coin" | "diceRoll" |
    "siren" | "phone" | "chat" | "blink" | "gem" | "heartbreak" | "confetti" | "crown" | "house" | "key" | "wings" |
    "bullseye" | "tide" | "clash" | "puff" | "tear" | "toast" | "roadRush" | "paperPlane" | "sandglass" | "crack" |
    "camera" | "paw" | "ghost" | "cloud" | "shootingStar" | "starburst" | "umbrella" | "dizzy" | "paint" | "stave" |
    "leafFall" | "sunrise" | "links" | "deal" | "verdict" | "eclipse" | "potion";

/** What the letters of the word do; see _lyricLetters.scss. */
export type LetterMotion =
    "explode" | "hop" | "shiver" | "melt" | "float" | "heartbeat" | "tumble" | "dissolve" | "flicker" | "gather" |
    "part" | "swing" | "wave" | "stretch" | "shake" | "sink" | "rise" | "ignite" | "flip" | "glitch" | "bloom" |
    "fall" | "breathe" | "crumble" | "rush" | "sway" | "shrink";

export type LyricThemeStyle = {
    colors: readonly [string, string];
    symbols: readonly [string, string];
    direction: -1 | 1;
    middle?: string;
    motion?: SymbolMotion;
    letters?: LetterMotion;
};

export type LyricThemeEntry = {
    style: LyricThemeStyle;
    pairs: readonly (readonly [string, string])[];
    variants?: readonly string[];
    nouns?: string;
    verbs?: string;
    particles?: false;
    nounPhrases?: readonly (readonly [prefix: string, stems: string])[];
};

export const lyricThemes = {
    // Longing
    longing: {
        style: { colors: ["#f3e6ff", "#957ef8"], middle: "#c9a4ff", symbols: ["", ""], direction: -1, motion: "paperPlane", letters: "stretch" },
        pairs: [["özledim", "I miss you"], ["hasret", "longing"], ["geri dön", "come back"],
            ["bekle beni", "wait for me"], ["aklımdasın", "on my mind"], ["kavuşmak", "reunite"]],
        variants: ["özlüyorum", "özlemişim", "özledin", "özlemişsin", "özledik", "özlemek", "özlem", "kavuştuk", "kavuşacağız", "geri döndün", "hasret çekmek", "you miss me", "missing you", "vuslat",
            "miss", "missed", "missing", "missin'", "misses"],
        nouns: "hasret özlem vuslat", verbs: "özle kavuş",
    },
    // Separation
    breakup: {
        style: { colors: ["#ffdce6", "#a97ed9"], middle: "#ef82b1", symbols: ["", ""], direction: 1, motion: "heartbreak", letters: "part" },
        pairs: [["ayrılık", "breakup"], ["kırık kalp", "broken heart"], ["beni terk ettin", "you left me"],
            ["sil beni", "erase me"], ["vazgeçmek", "give up"]],
        variants: ["kırık kalbim", "vazgeçtim", "vazgeçtin", "gave up", "hicran", "firkat", "firak", "ayrıldık", "ayrılmak", "breaking up", "breakin' up", "breaks up", "broke up", "break my heart", "breaking my heart", "broke my heart", "breaks my heart", "kalbim kırıldı", "kalbim kırık"],
        nouns: "ayrılık ayrılığ hicran firkat firak", verbs: "ayrıl vazgeç",
    },
    unfinished: {
        style: { colors: ["#ffe3e8", "#a085ce"], middle: "#d2a0cc", symbols: ["━", "━"], direction: 1, motion: "interrupted", letters: "part" },
        pairs: [["yarım kaldık", "we never finished"], ["noksan", "incomplete"], ["eksik", "lacking"]],
        variants: ["yarım kaldı", "noksanlık", "eksiklik", "unfinished"], nouns: "noksan noksanlık noksanlığ eksik eksiğ eksiklik eksikliğ",
    },
    // Recovery
    healing: {
        style: { colors: ["#d9ffe6", "#ffd98a"], middle: "#9fe6b4", symbols: ["", ""], direction: -1, motion: "stitch", letters: "gather" },
        pairs: [["iyileşmek", "heal"], ["yara izi", "scar"], ["affet beni", "forgive me"],
            ["yeniden başla", "start over"], ["barışmak", "make peace"], ["kendine gel", "pull yourself together"]],
        variants: ["iyileştim", "iyileşiyorum", "yara izim", "yara izleri", "scars", "affedin beni", "barıştık", "barışalım", "yeniden başladım",
            "heals", "healed", "healing", "healin'"],
    },
    // Intimacy
    closeness: {
        style: { colors: ["#ffecd8", "#ee7fb8"], middle: "#ffb6b8", symbols: ["", ""], direction: -1, motion: "heart", letters: "gather" },
        pairs: [["biriciğim", "my one and only"], ["yanımda kal", "stay with me"], ["göz göze", "eye to eye"],
            ["ellerini tutmak", "hold your hand"], ["ruh eşim", "my soulmate"], ["ilk öpücük", "first kiss"],
            ["arkadaştan fazlası", "more than friends"]],
        variants: ["biriciğime", "yanımda kaldın", "ellerini tuttum", "elini tutmak", "ruh eşime", "ilk öpücüğüm", "ilk öpücüğümüz"],
    },
    hold: {
        style: { colors: ["#fff3dc", "#b796e8"], middle: "#f0c2c4", symbols: ["", ""], direction: -1, motion: "links", letters: "gather" },
        pairs: [["tutunmak", "hold on"], ["sıkı tut", "hold tight"], ["elimi tut", "hold my hand"]],
        variants: ["hold", "held", "holding on", "hold onto me", "tutun", "tutundum", "tutunuyorum",
            "holds", "holding", "holdin'"], verbs: "tutun",
    },
    romance: {
        style: { colors: ["#ffe8ea", "#eb5898"], middle: "#ff9db6", symbols: ["", ""], direction: -1, motion: "petalFall" },
        pairs: [["romantizm", "romance"]], variants: ["romantic"], nouns: "romantizm",
    },
    lover: {
        style: { colors: ["#fff0f2", "#fb428d"], middle: "#ff9bbd", symbols: ["", ""], direction: -1, motion: "heart", letters: "heartbeat" },
        pairs: [["sevgili", "lover"], ["sevgilim", "my lover"], ["yâr", "beloved"], ["biricik sevgilim", "dearest love"]],
        variants: ["lovers", "secret lover", "lovers' eyes", "yârim", "can yoldaşım", "canan", "cânân", "yaren", "yâren", "meftun", "meftûn"],
        nouns: "sevgili yâr canan cânân yaren yâren meftun meftûn",
    },
    heartache: {
        style: { colors: ["#ffe0ea", "#a881cd"], middle: "#e18abf", symbols: ["", ""], direction: 1, motion: "heartbreak", letters: "heartbeat" },
        pairs: [["kalp ağrısı", "heartache"], ["gönül yarası", "heartbreak"], ["kırıldım", "I’m hurt"]],
        variants: ["kalbimi kırdın", "brokenhearted", "heartbreaks", "gönlüm kırık", "kırgın", "kırgınım", "kırgınlığım", "kayıp kalp"],
        nouns: "kırgın kırgınlık kırgınlığ",
    },
    yearning: {
        style: { colors: ["#f9e6ff", "#a37fdd"], middle: "#cfa2e6", symbols: ["♡", "·"], direction: -1, motion: "ripple", letters: "stretch" },
        pairs: [["gönül", "heart and soul"], ["içim sızlıyor", "my heart aches"], ["bağrına basmak", "hold close to the chest"]],
        variants: ["gönlüm", "gönlünde", "burning desire", "yearning", "sîneme", "sineme", "bağrım", "bağrına bastım"],
        nouns: "gönül gönl sine sîne bağr",
    },
    close: {
        style: { colors: ["#fff0e2", "#c08ae6"], middle: "#f6bdb0", symbols: ["›", "‹"], direction: -1, motion: "converge", letters: "gather" },
        pairs: [["yakın", "close"]], variants: ["closer"],
    },
    // Breath and voice
    breath: {
        style: { colors: ["#f0fcff", "#7fb0e8"], middle: "#b4def5", symbols: ["", ""], direction: -1, motion: "puff", letters: "breathe" },
        pairs: [["nefes", "breath"], ["nefes almak", "breathe"]], variants: ["breathes", "breathed", "breathing"], nouns: "nefes",
    },
    heartbeat: {
        style: { colors: ["#ffdfe2", "#fe4471"], middle: "#ff7f8f", symbols: ["♥", "·"], direction: -1, motion: "pulse", letters: "heartbeat" },
        pairs: [["nabız", "pulse"], ["kalp atışı", "heartbeat"]],
        variants: ["kalp atışım", "kalp atışları", "heartbeats", "beating", "heart beating", "beating heart", "heart is beating", "heart beats"],
        nouns: "nabız nabz",
    },
    whisper: {
        style: { colors: ["#f4fbff", "#8fa9cf"], middle: "#c4d9ec", symbols: ["∼", "·"], direction: -1, motion: "trace", letters: "dissolve" },
        pairs: [["fısıltı", "whisper"]], variants: ["fısıldadın", "fısıldamak", "whispers", "whispered",
            "whispering", "whisperin'"], nouns: "fısıltı",
    },
    scream: {
        style: { colors: ["#fff0ea", "#fe4766"], middle: "#ff8a70", symbols: ["", ""], direction: -1, motion: "voiceWave", letters: "shake" },
        pairs: [["çığlık", "scream"], ["feryat", "wail"]],
        variants: ["screams", "screaming", "wailing", "feryat etmek", "feryadım",
            "screamed"], nouns: "çığlık çığlığ feryat feryad",
    },
    listen: {
        style: { colors: ["#e2fff8", "#5fa6e2"], middle: "#94dcd8", symbols: ["◌", "♪"], direction: -1, motion: "ripple" },
        pairs: [["dinle", "listen"]], variants: ["listening", "dinliyorum",
            "listens", "listened"],
    },
    loud: {
        style: { colors: ["#ffe8c0", "#fe4c44"], middle: "#ff9e58", symbols: ["", ""], direction: -1, motion: "voiceWave", letters: "shake" },
        pairs: [["yüksek sesle", "loud"]], variants: ["louder", "out loud"],
    },
    silence: {
        style: { colors: ["#ecf0ff", "#8593c2"], middle: "#a9b4d6", symbols: ["○", "·"], direction: 1, motion: "contract", letters: "shrink" },
        pairs: [["sessizlik", "silence"], ["sükût", "stillness"]],
        variants: ["sükut", "sükûn", "sükun", "sessiz", "silent"], nouns: "sessizlik sessizliğ sükût sükut sükûn sükun",
    },
    // Light and shadow
    shadow: {
        style: { colors: ["#d5daee", "#8690cd"], middle: "#9ca8db", symbols: ["", ""], direction: 1, motion: "eclipse", letters: "sink" },
        pairs: [["karanlık", "darkness"], ["gölge", "shadow"], ["silüet", "silhouette"]],
        variants: ["siluet", "shadows", "silhouettes", "zifir", "zifiri karanlık", "pitch black"], nouns: "karanlık karanlığ gölge silüet siluet",
    },
    reflection: {
        style: { colors: ["#f4faff", "#8a9ae6"], middle: "#b9d2fa", symbols: ["◇", "◇"], direction: -1, motion: "split", letters: "flip" },
        pairs: [["yansıma", "reflection"], ["ayna", "mirror"]],
        variants: ["reflections", "mirrors"], nouns: "yansıma ayna",
    },
    spark: {
        style: { colors: ["#ffffff", "#ff9b4a"], middle: "#ffe08c", symbols: ["", ""], direction: -1, motion: "electric", letters: "flicker" },
        pairs: [["kıvılcım", "spark"]], variants: ["sparks",
            "sparked", "sparking", "sparkin'"], nouns: "kıvılcım",
    },
    illumination: {
        style: { colors: ["#fffce0", "#ffb84a"], middle: "#ffe48c", symbols: ["", ""], direction: -1, motion: "radiance", letters: "rise" },
        pairs: [["ışık", "light"], ["ışıklar", "lights"]],
        variants: ["lighting"], nouns: "ışık ışığ",
    },
    // Weather and horizon
    mist: {
        style: { colors: ["#f9fcff", "#9db0c4"], middle: "#cddbe6", symbols: ["", ""], direction: -1, motion: "cloud", letters: "dissolve" },
        pairs: [["sis", "fog"], ["çiy", "dew"]], nouns: "sis çiy",
    },
    wind: {
        style: { colors: ["#f0fffb", "#6fa6cc"], middle: "#a9dfe4", symbols: ["≋", "∿"], direction: -1, motion: "sweep", letters: "rush" },
        pairs: [["rüzgâr", "wind"], ["fırtına", "storm"], ["kasırga", "hurricane"], ["meltem", "breeze"], ["hava", "air"]],
        variants: ["rüzgar", "storms", "hurricanes", "tornado", "breezes", "sabah meltemi"], nouns: "rüzgâr rüzgar fırtına kasırga meltem",
    },
    rainbow: {
        style: { colors: ["#fec8c7", "#7fb4ff"], middle: "#ffe08a", symbols: ["⌒", "✦"], direction: -1, motion: "wave", letters: "wave" },
        pairs: [["gökkuşağı", "rainbow"]], variants: ["gök kuşağı", "rainbows"], nouns: "gökkuşağ",
    },
    sunset: {
        style: { colors: ["#ffd59a", "#9d78ff"], middle: "#ff8a7a", symbols: ["", ""], direction: 1, motion: "dawnLight", letters: "sink" },
        pairs: [["gün batımı", "sunset"], ["akşam", "evening"], ["alacakaranlık", "twilight"]],
        variants: ["gün batımında", "gün batımını", "sunsets", "dusk"], nouns: "akşam alacakaranlık alacakaranlığ",
    },
    weather: {
        style: { colors: ["#fff3b4", "#7fb0ee"], middle: "#bfe0f0", symbols: ["", "☀"], direction: -1, motion: "cloud" },
        pairs: [["hava durumu", "weather"]],
    },
    seasons: {
        style: { colors: ["#c8f0a8", "#8cc0ff"], middle: "#ffcf7a", symbols: ["", ""], direction: -1, motion: "leafFall", letters: "flip" },
        pairs: [["mevsim", "season"], ["mevsimler", "seasons"]], nouns: "mevsim",
    },
    sunlight: {
        style: { colors: ["#fffbd8", "#ff9a3c"], middle: "#ffd55c", symbols: ["", ""], direction: -1, motion: "sunrise" },
        pairs: [["güneş", "sun"], ["güneş ışığı", "sunlight"], ["gün ışığı", "daylight"]],
        variants: ["güneş ışığında", "sunshine", "daybreak", "sunlit", "seher", "seher vakti", "güneşim"], nouns: "güneş seher",
    },
    sky: {
        style: { colors: ["#f0fcff", "#6f9cff"], middle: "#a6d8ff", symbols: ["", "✦"], direction: -1, motion: "cloud", letters: "float" },
        pairs: [["gökyüzü", "sky"], ["bulut", "cloud"], ["ufuk", "horizon"]],
        variants: ["gök", "skies", "clouds", "horizons", "bulutların üstünde", "above the clouds"],
        nouns: "gökyüzü gökyüz gök göğ bulut ufuk ufuğ",
    },
    // Sea
    sea: {
        style: { colors: ["#d2fff4", "#269dea"], middle: "#6fdcdc", symbols: ["", ""], direction: -1, motion: "tide", letters: "wave" },
        pairs: [["dalga", "wave"], ["kıyı", "shore"], ["okyanus", "ocean"], ["gelgit", "tide"], ["su altında", "underwater"]],
        variants: ["waves", "shores", "oceans", "tides", "su altındaki", "derya deniz", "engin deniz", "deniz derya", "deniz", "sea", "seas", "seaside"],
        nouns: "dalga kıyı okyanus gelgit deniz",
    },
    depth: {
        style: { colors: ["#b8f4f4", "#7a87fe"], middle: "#56b2fd", symbols: ["", ""], direction: 1, motion: "submerge", letters: "sink" },
        pairs: [["derin", "deep"]], variants: ["derin derin", "deeper", "deepest"], nouns: "derin derinlik derinliğ",
    },
    lighthouse: {
        style: { colors: ["#fffbd6", "#4fb0e0"], middle: "#9ff0e2", symbols: ["", ""], direction: -1, motion: "scan" },
        pairs: [["deniz feneri", "lighthouse"]], variants: ["deniz fenerinde", "deniz fenerinin", "deniz fenerleri", "lighthouses"],
    },
    // Sky
    eclipse: {
        style: { colors: ["#ffe3b0", "#8c88e4"], middle: "#b499f0", symbols: ["", ""], direction: -1, motion: "eclipse", letters: "sink" },
        pairs: [["tutulma", "eclipse"]], variants: ["eclipses", "ay tutulması", "güneş tutulması"], nouns: "tutulma",
    },
    moonlight: {
        style: { colors: ["#f7fbff", "#8492e8"], middle: "#c2d2ff", symbols: ["", ""], direction: -1, motion: "moonrise" },
        pairs: [["ay ışığı", "moonlight"], ["dolunay", "full moon"], ["mehtap", "moonshine"], ["hilal", "crescent moon"]],
        variants: ["ay ışığında", "ay ışığının", "ay ışığına", "ay ışığını", "ay ışığıyla", "moon", "moons", "moonlit", "moon-lit", "full moons", "ay doğdu", "aya bak", "mâhtâb"],
        nouns: "dolunay mehtap mehtab hilal",
    },
    candle: {
        style: { colors: ["#fff8d8", "#f07a44"], middle: "#ffc470", symbols: ["", ""], direction: -1, motion: "flame", letters: "flicker" },
        pairs: [["mum", "candle"], ["mum ışığı", "candlelight"], ["mum yakmak", "light a candle"]],
        variants: ["mum ışığında", "mum yaktım", "mumları söndür", "candles", "candlelit", "lit a candle", "şem", "çıra", "çıra ateşi"],
        nouns: "mum çıra",
    },
    comet: {
        style: { colors: ["#ffffff", "#8483ff"], middle: "#b0ccff", symbols: ["", ""], direction: -1, motion: "shootingStar", letters: "rush" },
        pairs: [["kuyruklu yıldız", "comet"]], variants: ["kuyruklu yıldızlar", "kuyruklu yıldızın", "comets"],
    },
    orbit: {
        style: { colors: ["#eaecff", "#8b81fc"], middle: "#a7a4f4", symbols: ["✦", "·"], direction: -1, motion: "orbit" },
        pairs: [["galaksi", "galaxy"], ["yörünge", "orbit"]], variants: ["galaxies", "orbits"], nouns: "galaksi yörünge",
    },
    // City and roads
    neon: {
        style: { colors: ["#ffc0f5", "#4cd2ff"], middle: "#ba92fd", symbols: ["", ""], direction: -1, motion: "interference", letters: "flicker" },
        pairs: [["neon", "neon"], ["sokak lambası", "streetlight"], ["arka sokak", "backstreet"], ["şehir ışıkları", "city lights"]],
        variants: ["neon ışıkları", "sokak lambaları", "arka sokaklar", "streetlights", "backstreets"], nouns: "neon",
    },
    train: {
        style: { colors: ["#fff0c0", "#7a90f0"], middle: "#ff9ec4", symbols: ["", ""], direction: -1, motion: "roadRush", letters: "rush" },
        pairs: [["son tren", "last train"]], variants: ["son trene", "son treni", "son trende"],
    },
    redLight: {
        style: { colors: ["#ffd8d2", "#fe495a"], middle: "#fe7f79", symbols: ["●", "·"], direction: 1, motion: "steady" },
        pairs: [["kırmızı ışık", "red light"]], variants: ["kırmızı ışıkta", "kırmızı ışığı", "red lights"],
    },
    ride: {
        style: { colors: ["#ecfdff", "#6a8dfd"], middle: "#8fc4ff", symbols: ["", ""], direction: -1, motion: "headlights", letters: "rush" },
        pairs: [["gece sürüşü", "night drive"], ["bir tur at", "go for a ride"], ["benimle sür", "ride with me"], ["yola çık", "hit the road"]],
        variants: ["ride", "rides", "riding", "ridin'", "rode", "riding with you", "ride or die", "road trip", "long drive", "gece sürüşünde", "yola çıktım", "yola çıktık", "yollardayım", "yollardayız"],
    },
    footsteps: {
        style: { colors: ["#f0ffe6", "#74b0c4"], middle: "#aee0c0", symbols: ["", ""], direction: -1, motion: "footsteps", letters: "hop" },
        pairs: [["yürümek", "walk"], ["yürü benimle", "walk with me"], ["ayak sesi", "footstep"]],
        variants: ["yürü", "birlikte yürüyelim", "yürüyüş", "yürüyüşe", "ayak sesleri", "walks", "walked", "walking", "walkin'", "walk away", "walking away", "footsteps"],
        nouns: "yürüyüş", verbs: "yürü",
    },
    ascent: {
        style: { colors: ["#eafff2", "#8a96ff"], middle: "#a2d8f5", symbols: ["↑", "✦"], direction: -1, motion: "lift", letters: "rise" },
        pairs: [["yükselmek", "rise"], ["yükseklere", "up high"], ["uçmak", "fly"], ["çok yüksek", "so high"]],
        variants: ["high", "higher", "get high", "getting high", "fly high", "sky high", "rising", "flying", "flew", "uç", "yüksekte", "yüksel", "havalanmak", "havalandım",
            "flies", "rises"],
        nouns: "yükseklik yüksekliğ", verbs: "uç yüksel havalan",
    },
    road: {
        style: { colors: ["#f0ecff", "#958cc9"], middle: "#b7afd8", symbols: ["", ""], direction: -1, motion: "roadRush", letters: "stretch" },
        pairs: [["yol", "road"], ["sokak", "street"], ["şehir", "city"], ["yolculuk", "journey"]],
        variants: ["roads", "streets", "cities", "journeys", "uzun yol", "on the road"], nouns: "yol sokak sokağ şehir şehr yolculuk yolculuğ",
    },
    // Memory
    memory: {
        style: { colors: ["#fff4d8", "#b98b5b"], middle: "#e2bf8c", symbols: ["✧", "·"], direction: 1, motion: "frame", letters: "dissolve" },
        pairs: [["hatıra", "memory"], ["unutma", "don’t forget"], ["dün", "yesterday"], ["eskiden", "back then"], ["iz bıraktın", "you left a mark"], ["hatırla", "remember"], ["hatırlat", "remind"]],
        variants: ["hatıralar", "memories", "unutmayın", "iz bıraktı", "yadigâr", "yadigar", "keepsake", "keepsakes",
            "remembers", "remembered", "remembering", "rememberin'", "reminds", "reminded", "reminding", "reminder"],
        nouns: "hatıra yadigâr yadigar", verbs: "hatırla hatırlat hatırlan",
    },
    forget: {
        style: { colors: ["#eeeaff", "#948ec1"], middle: "#b5afd6", symbols: ["", ""], direction: 1, motion: "lossFade", letters: "dissolve" },
        pairs: [["unutmak", "forget"]], variants: ["unut", "forgets", "forgetting", "forgot", "unuttum", "unutuyorum", "unutuyor"],
    },
    photograph: {
        style: { colors: ["#fffaf0", "#b8956a"], middle: "#e6c79a", symbols: ["", ""], direction: -1, motion: "camera" },
        pairs: [["fotoğraf", "photograph"]], variants: ["photos", "photo", "photographs"], nouns: "fotoğraf",
    },
    replay: {
        style: { colors: ["#fff0da", "#8c90e0"], middle: "#cdb2e0", symbols: ["↶", "✧"], direction: 1, motion: "unravel", letters: "flip" },
        pairs: [["geçmiş", "the past"], ["geriye sar", "rewind"], ["bir zamanlar", "once upon a time"]],
        variants: ["rewinding", "geri sarmak", "eski günler", "old days", "back in time"], nouns: "geçmiş",
    },
    picture: {
        style: { colors: ["#fff3d2", "#b08cf0"], middle: "#e2b9d6", symbols: ["✧", "·"], direction: -1, motion: "frame" },
        pairs: [["resim", "picture"], ["resimler", "pictures"]], nouns: "resim resm",
    },
    // Dream and unease
    unease: {
        style: { colors: ["#eee0ff", "#9f84d5"], middle: "#b899e5", symbols: ["", ""], direction: -1, motion: "ghost", letters: "shiver" },
        pairs: [["kâbus", "nightmare"], ["hayalet", "ghost"]],
        variants: ["kabus", "nightmares", "ghosts"], nouns: "kâbus kabus hayalet",
    },
    mirage: {
        style: { colors: ["#f2eaff", "#a07fe6"], middle: "#c4a6e6", symbols: ["∿", "·"], direction: -1, motion: "mirage", letters: "wave" },
        pairs: [["serap", "mirage"], ["yanılsama", "illusion"]], variants: ["mirages", "illusions"], nouns: "serap serab yanılsama",
    },
    echo: {
        style: { colors: ["#f2eaff", "#9781ea"], middle: "#bca9ec", symbols: ["◌", "◌"], direction: -1, motion: "ripple", letters: "stretch" },
        pairs: [["yankı", "echo"]], variants: ["echoes", "echoing", "yankılandı", "yankılanıyor",
            "echoed"], nouns: "yankı",
    },
    secret: {
        style: { colors: ["#efe4ff", "#a582d2"], middle: "#bc99e2", symbols: ["", "·"], direction: 1, motion: "key", letters: "shrink" },
        pairs: [["sır", "secret"]], variants: ["secrets", "kimseler duymasın", "söyleme bilmesinler", "keep it a secret"],
        nouns: "sır sırr",
    },
    fear: {
        style: { colors: ["#eeeeff", "#958ad2"], middle: "#aca0e3", symbols: ["⌁", "·"], direction: 1, motion: "contract", letters: "shiver" },
        pairs: [["korku", "fear"], ["korkmak", "be afraid"], ["korkuyorum", "I’m scared"]],
        variants: ["afraid", "scared", "fears", "fearful",
            "feared", "fearing", "fearin'"], nouns: "korku", verbs: "kork",
    },
    disappear: {
        style: { colors: ["#f0ecff", "#968cc4"], middle: "#b9add8", symbols: ["", ""], direction: 1, motion: "ghost", letters: "dissolve" },
        pairs: [["kaybolmak", "disappear"]], variants: ["kayboldum", "kayboldun", "kayboldu", "disappeared", "disappearing",
            "disappears", "vanish", "vanishes", "vanished", "vanishing", "vanishin'"],
    },
    // Freedom and fate
    freedom: {
        style: { colors: ["#dcf7ff", "#ffd77a"], middle: "#9ed8f4", symbols: ["", ""], direction: -1, motion: "wings", letters: "float" },
        pairs: [["özgürlük", "freedom"], ["kanat", "wings"], ["kaçış", "escape"]],
        variants: ["wing", "escaped", "escaping",
            "escapes"], nouns: "özgürlük özgürlüğ kanat kanad kaçış",
    },
    chains: {
        style: { colors: ["#e4eef4", "#c49a5c"], middle: "#a8b8c6", symbols: ["", ""], direction: 1, motion: "links", letters: "shake" },
        pairs: [["zincir", "chains"]], variants: ["chain",
            "chained", "chaining", "chainin'"], nouns: "zincir",
    },
    fate: {
        style: { colors: ["#e4f0ff", "#ffc76a"], middle: "#a9b0f2", symbols: ["", "✦"], direction: -1, motion: "deal" },
        pairs: [["kader", "fate"], ["tesadüf", "coincidence"], ["yazgı", "destiny"], ["çark-ı felek", "wheel of fortune"]],
        variants: ["coincidences", "felek", "baht", "talih", "çarkıfelek", "kaderim", "kaderine bırak", "my fate", "fate brought us together"],
        nouns: "kader tesadüf yazgı felek feleğ baht talih",
    },
    luck: {
        style: { colors: ["#dcffd8", "#f2cf4e"], middle: "#7fe08a", symbols: ["", "☘"], direction: -1, motion: "verdict", letters: "hop" },
        pairs: [["şans", "luck"]], variants: ["lucky",
            "luckily", "unlucky", "luckiest", "neyse ki", "şans eseri"], nouns: "şans",
    },
    // Music
    chorus: {
        style: { colors: ["#ffdcf4", "#9c7cff"], middle: "#ec9ce8", symbols: ["", "♪"], direction: -1, motion: "stave", letters: "wave" },
        pairs: [["nakarat", "chorus"], ["alkış", "applause"], ["şarkı söylemek", "sing"]],
        variants: ["choruses", "alkışla", "alkışladılar", "sings", "singing", "singin'", "sang", "sung"], nouns: "nakarat alkış",
    },
    bass: {
        style: { colors: ["#febffa", "#8882fe"], middle: "#b992fe", symbols: ["◌", "·"], direction: -1, motion: "beat", letters: "shake" },
        pairs: [["bas", "bass"]],
    },
    vinyl: {
        style: { colors: ["#ffd8ee", "#9988d1"], middle: "#bf95e8", symbols: ["◔", "·"], direction: -1, motion: "spin" },
        pairs: [["plak", "vinyl"]], nouns: "plak plağ",
    },
    stage: {
        style: { colors: ["#fff3c8", "#a474fd"], middle: "#ff9fd8", symbols: ["", ""], direction: -1, motion: "scan", letters: "rise" },
        pairs: [["sahne", "stage"]], variants: ["on stage"], nouns: "sahne",
    },
    repeat: {
        style: { colors: ["#ffdcf4", "#8b80ff"], middle: "#cf9ff4", symbols: ["↻", "·"], direction: -1, motion: "spin", letters: "flip" },
        pairs: [["tekrar et", "repeat"]], variants: ["tekrar ettim", "tekrar etti", "repeated",
            "repeats", "repeating", "repeatin'", "again", "once again", "again and again", "over and over", "one more time", "yine", "yeniden", "tekrar", "tekrardan", "gene"],
    },
    // Reactions
    shush: {
        style: { colors: ["#f0ebff", "#8991c4"], middle: "#b8bada", symbols: ["─", "·"], direction: 1, motion: "fade", letters: "shrink" },
        pairs: [["şşş", "shh"]], variants: ["şş", "shhh"],
    },
    puzzled: {
        style: { colors: ["#fff2cc", "#a07cf0"], middle: "#e8b4c4", symbols: ["?", "?"], direction: -1, motion: "orbit", letters: "tumble" },
        pairs: [["ha?", "huh?"]],
    },
    encouragement: {
        style: { colors: ["#fff5b0", "#ff7a6a"], middle: "#ffbf6c", symbols: ["››", "✦"], direction: -1, motion: "lift", letters: "hop" },
        pairs: [["hadi", "come on"]],
    },
    reaction: {
        style: { colors: ["#fff5c0", "#f07ad0"], middle: "#ffb08c", symbols: ["", ""], direction: -1, motion: "starburst", letters: "shake" },
        pairs: [["eyvah", "uh-oh"], ["tüh", "oops"], ["yok artık", "get out of here"]],
        variants: ["what the hell", "how the hell", "hell no"],
    },
    weapon: {
        style: { colors: ["#f2f7ff", "#8195c1"], middle: "#aebcd6", symbols: ["", ""], direction: -1, motion: "clash" },
        pairs: [["silah", "weapon"]],
        variants: ["silâh", "gun", "guns", "weapons", "firearm", "firearms", "armed"],
        nouns: "silah silâh",
    },
    sublime: {
        style: { colors: ["#fffbe4", "#b79cf5"], middle: "#e6d0f0", symbols: ["✧", "◌"], direction: -1, motion: "halo", letters: "rise" },
        pairs: [["yüce", "sublime"], ["yücelik", "grandeur"]],
        variants: ["exalted", "lofty", "majestic", "almighty", "the almighty"],
        nouns: "yüce yücelik yüceliğ",
    },
    god: {
        style: { colors: ["#fffdec", "#c8a8f5"], middle: "#f7dfa4", symbols: ["✦", "·"], direction: -1, motion: "radiance", letters: "rise" },
        pairs: [["tanrı", "god"]], nouns: "tanrı",
    },
    allah: {
        style: { colors: ["#fff9e0", "#cf9f46"], middle: "#f0d48c", symbols: ["ﷲ", ""], direction: -1, motion: "calligraphy" },
        pairs: [], variants: ["allah", "allahım"],
    },
    invocation: {
        style: { colors: ["#fffbe0", "#9aa8ff"], middle: "#d9d4f0", symbols: ["✦", "·"], direction: -1, motion: "radiance", letters: "rise" },
        pairs: [["tanrım", "my god"], ["aman tanrım", "oh my god"]],
    },
    eros: {
        style: { colors: ["#ffe6e8", "#f5479a"], middle: "#ff8ca8", symbols: ["", ""], direction: -1, motion: "bullseye", letters: "heartbeat" },
        pairs: [], variants: ["eros"],
    },
    thor: {
        style: { colors: ["#fffbd4", "#8284fe"], middle: "#b8c4ff", symbols: ["", ""], direction: 1, motion: "clash", letters: "ignite" },
        pairs: [], variants: ["thor"],
    },
    // Promises and trust
    promise: {
        style: { colors: ["#fff7da", "#c99a48"], middle: "#f0ce8c", symbols: ["⌒", "⌣"], direction: -1, motion: "knot", letters: "gather" },
        pairs: [["söz ver", "promise me"], ["güven", "trust"], ["sadakat", "loyalty"], ["yemin", "oath"]],
        variants: ["söz verdim", "söz verdin", "söz verdik", "promise", "promised", "yemin ettim", "yemin etmek",
            "ahde vefa", "vefalı", "vefasız", "keep my word",
            "promises", "promising", "promisin'", "trusts", "trusted", "trusting", "trustin'"],
        nouns: "güven sadakat yemin",
    },
    betrayal: {
        style: { colors: ["#f0dcc0", "#ae81c2"], middle: "#cf98b3", symbols: ["", ""], direction: 1, motion: "crack", letters: "part" },
        pairs: [["ihanet", "betrayal"], ["tutulmamış söz", "broken promise"]],
        variants: ["ihanet etti", "ihanet etmek", "betrayed", "broken promises", "tutulmayan söz",
            "betray", "betrays", "betraying", "betrayin'"], nouns: "ihanet",
    },
    // First dates and weddings
    firstDate: {
        style: { colors: ["#fff8f0", "#e08ab8"], middle: "#f8c4d4", symbols: ["", ""], direction: -1, motion: "toast" },
        pairs: [["ilk buluşma", "first date"], ["birlikte yaşlan", "grow old together"]],
        variants: ["ilk buluşmamız", "ilk buluşmada", "birlikte yaşlanalım"],
    },
    ring: {
        style: { colors: ["#fffbf0", "#c8b0e8"], middle: "#f0dca8", symbols: ["", ""], direction: -1, motion: "gem" },
        pairs: [["yüzük", "ring"], ["nişan", "engagement"]],
        variants: ["rings", "wedding ring", "engagement ring"], nouns: "yüzük yüzüğ nişan",
    },
    wedding: {
        style: { colors: ["#ffffff", "#dcb8e8"], middle: "#ffe0ec", symbols: ["", ""], direction: -1, motion: "confetti", letters: "bloom" },
        pairs: [["düğün", "wedding"], ["gelin", "bride"]], variants: ["weddings", "brides"], nouns: "düğün gelin",
    },
    // Inner conflict
    jealousy: {
        style: { colors: ["#f0ffc4", "#55ab64"], middle: "#a8d878", symbols: ["", ""], direction: -1, motion: "blink", letters: "shrink" },
        pairs: [["kıskançlık", "jealousy"]], variants: ["jealous", "kıskandım", "kıskanıyorum", "kıskanç"], nouns: "kıskançlık kıskançlığ",
    },
    regret: {
        style: { colors: ["#f2e8ff", "#9c8ac4"], middle: "#b8a6d2", symbols: ["‹", "·"], direction: -1, motion: "unravel", letters: "sink" },
        pairs: [["pişmanlık", "regret"], ["suçluluk", "guilt"], ["şüphe", "doubt"]],
        variants: ["pişmanım", "regrets", "guilty", "doubts", "şüpheliyim",
            "regretted", "regretting", "regrettin'", "doubted", "doubting", "doubtin'"],
        nouns: "pişmanlık pişmanlığ suçluluk suçluluğ şüphe",
    },
    pride: {
        style: { colors: ["#fff6d0", "#c98a30"], middle: "#f5c868", symbols: ["", ""], direction: -1, motion: "crown", letters: "rise" },
        pairs: [["gurur", "pride"]], variants: ["proud", "gururlu"], nouns: "gurur",
    },
    // Protection
    shelter: {
        style: { colors: ["#f0fbff", "#6fa0d8"], middle: "#a9d4ee", symbols: ["", ""], direction: -1, motion: "umbrella" },
        pairs: [["güvende", "safe"], ["sığınak", "shelter"], ["koru beni", "protect me"],
            ["teselli", "comfort"], ["merhamet", "mercy"], ["kalkan", "shield"]],
        variants: ["güvendeyim", "güvendesin", "beni koru", "take shelter", "shields", "teselli et"],
        nouns: "sığınak sığınağ teselli merhamet kalkan",
    },
    // Tears
    tears: {
        style: { colors: ["#f2faff", "#7295d4"], middle: "#aecbea", symbols: ["", ""], direction: 1, motion: "tear", letters: "sink" },
        pairs: [["gözyaşı", "teardrop"], ["ağlamak", "cry"], ["içimi dökmek", "pour my heart out"],
            ["gözyaşlarını sil", "wipe your tears"]],
        variants: ["göz yaşı", "gözyaşları", "teardrops", "tears", "crying", "cried", "ağladım", "ağlıyorum", "içimi döktüm", "gözyaşı seli",
            "cries", "weep", "weeps", "wept", "weeping", "weepin'", "tear"],
        nouns: "gözyaşı gözyaş", verbs: "ağla",
    },
    wound: {
        style: { colors: ["#ffe0dc", "#e56481"], middle: "#f98284", symbols: ["", ""], direction: 1, motion: "stitch" },
        pairs: [["yara", "wound"], ["yaralı", "wounded"], ["sızı", "ache"]],
        variants: ["yaralandım", "yaralanmak", "wounds", "aches", "aching", "iç acısı",
            "wounding", "woundin'"], nouns: "yara sızı",
    },
    sorrow: {
        style: { colors: ["#eeeafa", "#948dc6"], middle: "#aba4d3", symbols: ["", ""], direction: 1, motion: "tear", letters: "sink" },
        pairs: [["dert", "troubles"], ["keder", "grief"], ["gam", "melancholy"], ["çile", "anguish"]],
        variants: ["mahzun", "hüzünlü", "melancholic", "grieving", "gamlı", "elem", "muzdarip", "mustarip",
            "grieve", "grieves", "grieved"], nouns: "dert derd keder gam çile elem",
    },
    sigh: {
        style: { colors: ["#eff6ff", "#8e9fbe"], middle: "#bccbe0", symbols: ["", ""], direction: -1, motion: "puff", letters: "breathe" },
        pairs: [["iç çekiş", "sigh"]], variants: ["iç çektim", "iç çekmek", "sighed",
            "sighs", "sighing", "sighin'"],
    },
    sob: {
        style: { colors: ["#e6f0ff", "#7e91d5"], middle: "#a3b4e0", symbols: ["", ""], direction: 1, motion: "tear", letters: "shiver" },
        pairs: [["hıçkırık", "sob"]], variants: ["sobbing", "sobbed",
            "sobs"], nouns: "hıçkırık hıçkırığ",
    },
    // Fabric and scent
    fabric: {
        style: { colors: ["#fce8ff", "#ab7ae0"], middle: "#cda0dc", symbols: ["∿", "✧"], direction: -1, motion: "sweep", letters: "wave" },
        pairs: [["kadife", "velvet"], ["ipek", "silk"], ["dantel", "lace"]], nouns: "kadife ipek ipeğ dantel",
    },
    perfume: {
        style: { colors: ["#fff0fc", "#a688c0"], middle: "#dcb8dc", symbols: ["", ""], direction: -1, motion: "puff", letters: "float" },
        pairs: [["parfüm", "perfume"]], variants: ["perfumes", "fragrance"], nouns: "parfüm",
    },
    lipstick: {
        style: { colors: ["#ffd6dc", "#ee5983"], middle: "#ff7997", symbols: ["", ""], direction: -1, motion: "kiss" },
        pairs: [["ruj", "lipstick"], ["topuklu ayakkabı", "high heels"]],
        variants: ["topuklu ayakkabılar", "high-heeled shoes"], nouns: "ruj",
    },
    lipGloss: {
        style: { colors: ["#fff5fa", "#ee6aa4"], middle: "#ffb0d0", symbols: ["", "✧"], direction: -1, motion: "gloss" },
        pairs: [["dudak parlatıcısı", "lip gloss"]],
        variants: ["dudak parlatıcısını", "dudak parlatıcım", "lipgloss", "glossy lips", "lip glosses"],
    },
    chill: {
        style: { colors: ["#f5fdff", "#6fa8ea"], middle: "#b4def8", symbols: ["❄", "·"], direction: 1, motion: "frost", letters: "shiver" },
        pairs: [["üşümek", "feel cold"], ["üşüyorum", "I’m freezing"], ["titremek", "shiver"]],
        variants: ["üşü", "üşüdüm", "üşümüşüm", "üşüdün mü", "çok üşüdüm", "çok üşüyorum", "shivers", "shivering", "shivered", "chills", "so cold", "freeze", "freezing cold", "froze", "frozen",
            "freezes", "tremble", "trembles", "trembled", "trembling", "tremblin'"],
        verbs: "üşü titre",
    },
    // Horizons
    aurora: {
        style: { colors: ["#c0ffd8", "#a07cf0"], middle: "#6fdcc8", symbols: ["∿", "∿"], direction: -1, motion: "mirage", letters: "wave" },
        pairs: [["kuzey ışıkları", "northern lights"]], variants: ["kuzey ışıklarını", "aurora borealis"],
    },
    desert: {
        style: { colors: ["#fff4d0", "#ca8241"], middle: "#eec07c", symbols: ["⁝", "·"], direction: 1, motion: "terrain" },
        pairs: [["çöl", "desert"], ["kum", "sand"], ["kum fırtınası", "sandstorm"]],
        variants: ["kum fırtınasında", "deserts", "sandstorms", "beyaban", "beyâban", "beyâbân"], nouns: "çöl kum beyaban beyâban beyâbân",
    },
    oasis: {
        style: { colors: ["#f2ffd8", "#32a1d3"], middle: "#7fe0c4", symbols: ["", ""], direction: 1, motion: "tide" },
        pairs: [["vaha", "oasis"], ["şelale", "waterfall"]], variants: ["oases", "waterfalls"], nouns: "vaha şelale",
    },
    // Wings and fireflies
    butterfly: {
        style: { colors: ["#ffecf4", "#7f8cf5"], middle: "#e8a0ec", symbols: ["", ""], direction: -1, motion: "wings", letters: "float" },
        pairs: [["kelebek", "butterfly"]], variants: ["butterflies"], nouns: "kelebek kelebeğ",
    },
    firefly: {
        style: { colors: ["#fbffc8", "#8fb03c"], middle: "#dcec6c", symbols: ["·", "·"], direction: -1, motion: "glimmer", letters: "flicker" },
        pairs: [["ateş böceği", "firefly"]], variants: ["ateşböceği", "ateş böcekleri", "fireflies"],
    },
    bee: {
        style: { colors: ["#fffbd0", "#cb8402"], middle: "#ffd048", symbols: ["·", "≋"], direction: -1, motion: "flutter", letters: "shiver" },
        pairs: [["arı", "bee"]], variants: ["bees", "honeybee"], nouns: "arı",
    },
    birds: {
        style: { colors: ["#ffffff", "#82a4dc"], middle: "#bcd6f5", symbols: ["", ""], direction: -1, motion: "wings", letters: "float" },
        pairs: [["serçe", "sparrow"], ["kırlangıç", "swallow"], ["güvercin", "dove"], ["atmaca", "sparrowhawk"], ["kuş", "bird"]],
        variants: ["sparrows", "swallows", "doves", "sparrowhawks", "birds", "birdie", "kuşlar"], nouns: "serçe kırlangıç kırlangıc güvercin atmaca kuş",
    },
    cat: {
        style: { colors: ["#fff0d8", "#d87f9c"], middle: "#f8ba94", symbols: ["", ""], direction: -1, motion: "paw", letters: "hop" },
        pairs: [["kedi", "cat"]], variants: ["cats"], nouns: "kedi",
    },
    dog: {
        style: { colors: ["#fff4d6", "#c58549"], middle: "#e8b47c", symbols: ["", ""], direction: -1, motion: "paw", letters: "hop" },
        pairs: [["köpek", "dog"]], variants: ["dogs"], nouns: "köpek köpeğ",
    },
    // Folklore and prophecy
    fairytale: {
        style: { colors: ["#fff0fb", "#8fb8f8"], middle: "#d0c0ff", symbols: ["", ""], direction: -1, motion: "pageTurn", letters: "float" },
        pairs: [["masal", "fairy tale"], ["peri", "fairy"], ["efsane", "legend"]],
        variants: ["fairytales", "fairy tales", "fairies", "legends"], nouns: "masal peri efsane",
    },
    prophecy: {
        style: { colors: ["#f6ecff", "#9e7af7"], middle: "#c49cf0", symbols: ["", ""], direction: -1, motion: "iris", letters: "sway" },
        pairs: [["kehanet", "prophecy"], ["tılsımlı yüzük", "enchanted ring"]],
        variants: ["tılsımlı yüzüğüm", "prophecies"], nouns: "kehanet",
    },
    curse: {
        style: { colors: ["#eedcff", "#a681d4"], middle: "#bf95e9", symbols: ["", ""], direction: 1, motion: "spiral", letters: "glitch" },
        pairs: [["lanet", "curse"]], variants: ["lanetli", "cursed", "curses",
            "cursing", "cursin'"], nouns: "lanet",
    },
    heaven: {
        style: { colors: ["#fffff4", "#a8c4ff"], middle: "#dcecff", symbols: ["✧", "·"], direction: -1, motion: "halo", letters: "rise" },
        pairs: [["cennet", "heaven"], ["cennet bahçesi", "garden of eden"], ["gökyüzü gibi", "like heaven"]],
        variants: ["heavenly", "heavens", "in heaven", "paradise", "firdevs", "göksel"], nouns: "cennet firdevs",
    },
    hell: {
        style: { colors: ["#fff0c0", "#fe4d3f"], middle: "#ff8c4c", symbols: ["", ""], direction: 1, motion: "embers", letters: "ignite" },
        pairs: [["cehennem", "hell"], ["cehennemde yan", "burn in hell"]],
        variants: ["hellfire", "hellish", "living hell", "go to hell", "cehennem ateşi", "cehennem azabı"], nouns: "cehennem",
    },
    // Doors and thresholds
    doorway: {
        style: { colors: ["#fff6dc", "#8c98d8"], middle: "#d8c4c8", symbols: ["", ""], direction: -1, motion: "hinge" },
        pairs: [["kapı", "door"], ["pencere", "window"], ["eşik", "threshold"]],
        variants: ["doors", "windows", "thresholds"], nouns: "kapı pencere eşik eşiğ",
    },
    lock: {
        style: { colors: ["#fff8dc", "#a890d0"], middle: "#dcc4a4", symbols: ["", "·"], direction: -1, motion: "key" },
        pairs: [["anahtar", "key"], ["kilit", "lock"]], variants: ["keys", "locks", "locked",
            "locking", "lockin'"], nouns: "anahtar kilit kilid",
    },
    stairs: {
        style: { colors: ["#fff7e2", "#9490e0"], middle: "#c8c4e4", symbols: ["·", "✦"], direction: -1, motion: "steps", letters: "hop" },
        pairs: [["merdiven", "stairs"]], variants: ["stairway", "staircase"], nouns: "merdiven",
    },
    // Flavors
    cherry: {
        style: { colors: ["#ffd8dc", "#f45572"], middle: "#ff7b8c", symbols: ["●", "●"], direction: -1, motion: "split", letters: "swing" },
        pairs: [["kiraz", "cherry"]], variants: ["cherries"], nouns: "kiraz",
    },
    honey: {
        style: { colors: ["#fffbd4", "#cc830a"], middle: "#f8c448", symbols: ["♦", "·"], direction: 1, motion: "drop", letters: "melt" },
        pairs: [["bal", "honey"]], nouns: "bal",
    },
    flavor: {
        style: { colors: ["#ffefa8", "#fe4e38"], middle: "#ff9850", symbols: ["", ""], direction: -1, motion: "flame", letters: "shiver" },
        pairs: [["acı biber", "chili pepper"], ["limon", "lemon"], ["tarçın", "cinnamon"], ["tat", "taste"]],
        variants: ["chilli pepper", "chili peppers", "lemons",
            "tastes", "tasted", "tasting", "tastin'"], nouns: "limon tarçın",
    },
    coffee: {
        style: { colors: ["#f8ead8", "#be8769"], middle: "#d89c72", symbols: ["", ""], direction: -1, motion: "puff" },
        pairs: [["kahve", "coffee"], ["telve", "coffee grounds"]], nouns: "kahve telve",
    },
    // Motion and rest
    rest: {
        style: { colors: ["#f0fff4", "#84b8b4"], middle: "#b8dccc", symbols: ["●", "·"], direction: -1, motion: "steady", letters: "breathe" },
        pairs: [["sakin", "calm"], ["bekle", "wait"], ["yavaş", "slow"]],
        variants: ["sakin ol", "bekleyin", "waiting", "slowly", "yavaşça",
            "waits", "waited"],
    },
    return: {
        style: { colors: ["#eafff6", "#9c98ec"], middle: "#a9e0dc", symbols: ["↶", "·"], direction: -1, motion: "orbit", letters: "gather" },
        pairs: [["dönmek", "turn back"], ["geriye bak", "look back"], ["başa dön", "back to the start"]],
        variants: ["dön", "dönüyorum", "döndüm", "döndün", "dönerim", "turning back", "going back", "way back", "dönüş",
            "return", "returns", "returned", "returning", "returnin'"], nouns: "dönüş", verbs: "dön",
    },
    running: {
        style: { colors: ["#f2ffe8", "#48b0dc"], middle: "#90e4c0", symbols: ["", ""], direction: -1, motion: "shootingStar", letters: "rush" },
        pairs: [["koşmak", "go for a run"], ["kaçmak", "run away"], ["koş bana", "run to me"]],
        variants: ["running away", "ran away", "keep running", "kaçıp gitmek"], verbs: "koş kaç",
    },
    stay: {
        style: { colors: ["#fff2e6", "#b088d0"], middle: "#e8bcc4", symbols: ["", ""], direction: -1, motion: "links", letters: "gather" },
        pairs: [["kal benimle", "stay by my side"], ["burada kal", "stay here"], ["gitme", "don’t go"]],
        variants: ["kal", "kalmak", "kal yanımda", "gitme lütfen", "beni bırakma", "don’t leave me", "stay", "stays", "stayed", "staying", "stay awhile", "please stay"],
        verbs: "kal",
    },
    stop: {
        style: { colors: ["#ffe8c4", "#fb4c65"], middle: "#ff9c80", symbols: ["━", "·"], direction: 1, motion: "interrupted", letters: "shake" },
        pairs: [["dur", "stop"]], variants: ["durdum", "stopped",
            "stops", "stopping", "stoppin'"],
    },
    hurry: {
        style: { colors: ["#f0ffdc", "#48c8dc"], middle: "#a0eca8", symbols: ["", ""], direction: -1, motion: "headlights", letters: "rush" },
        pairs: [["acele et", "hurry up"], ["koş", "run"]],
        variants: ["acele edin", "hurry", "koşuyorum", "koştum", "running", "ran", "rush", "rushing", "rushed", "rushes",
            "hurries", "hurried", "hurrying", "hurryin'", "runs"],
    },
    // Writing and letters
    ink: {
        style: { colors: ["#dce0ff", "#868ae6"], middle: "#9da2f4", symbols: ["", ""], direction: 1, motion: "ink", letters: "melt" },
        pairs: [["mürekkep", "ink"], ["kalem", "pen"], ["dolma kalem", "fountain pen"], ["yazmak", "write"]],
        variants: ["writes", "writing", "wrote", "written"], nouns: "mürekkep mürekkeb kalem",
    },
    letter: {
        style: { colors: ["#fffbea", "#b48cc4"], middle: "#ecd0c0", symbols: ["", ""], direction: -1, motion: "envelope" },
        pairs: [["mektup", "letter"]], variants: ["letters"], nouns: "mektup mektub",
    },
    read: {
        style: { colors: ["#fff8e4", "#88a8d8"], middle: "#c8d0dc", symbols: ["", ""], direction: -1, motion: "pageTurn" },
        pairs: [["okumak", "read"]], variants: ["reading", "okudum", "okuyorum",
            "reads"],
    },
    paper: {
        style: { colors: ["#fffdf4", "#b8a8dc"], middle: "#e8dcec", symbols: ["", ""], direction: -1, motion: "paperPlane" },
        pairs: [["kâğıt", "paper"], ["şiir", "poetry"]],
        variants: ["kağıt", "poem", "poems"], nouns: "kâğıt kâğıd kağıt kağıd şiir",
    },
    signature: {
        style: { colors: ["#fff4e0", "#9f83d6"], middle: "#d4b0d0", symbols: ["", "·"], direction: -1, motion: "chalk", letters: "wave" },
        pairs: [["imza", "signature"], ["nokta", "full stop"], ["her şeyi imzala", "sign everything"]],
        variants: ["signatures", "imzalamak", "hepsini imzala", "signed everything", "sign it all"], nouns: "imza nokta", verbs: "imzala",
    },
    // Time
    hourglass: {
        style: { colors: ["#fff8d8", "#bc8b45"], middle: "#e4c088", symbols: ["", ""], direction: 1, motion: "sandglass" },
        pairs: [["kum saati", "hourglass"]], variants: ["kum saatinde", "hourglasses"],
    },
    calendar: {
        style: { colors: ["#fff8e4", "#9c9cdc"], middle: "#dcc0d0", symbols: ["", ""], direction: -1, motion: "pageTurn" },
        pairs: [["takvim", "calendar"], ["yarın", "tomorrow"]], variants: ["calendars"], nouns: "takvim",
    },
    lastTime: {
        style: { colors: ["#fff9dc", "#a888d8"], middle: "#e0c4d4", symbols: ["", ""], direction: -1, motion: "sandglass", letters: "dissolve" },
        pairs: [["son kez", "one last time"], ["bir daha", "once more"], ["geç kaldım", "I’m late"]],
        variants: ["geç kaldın", "geç kalmak", "too late"],
    },
    now: {
        style: { colors: ["#fffbd0", "#ff7c48"], middle: "#ffc860", symbols: ["", ""], direction: -1, motion: "clock", letters: "hop" },
        pairs: [["şimdi", "now"]],
    },
    // Body and sensation
    smoke: {
        style: { colors: ["#f0f0f4", "#9692a9"], middle: "#b4b0c0", symbols: ["", ""], direction: -1, motion: "puff", letters: "dissolve" },
        pairs: [["sigara", "cigarette"], ["duman", "smoke"], ["kül", "ash"]],
        variants: ["cigarettes", "ashes", "smoky", "dumandan",
            "smokes", "smoked", "smoking", "smokin'"], nouns: "sigara duman kül",
    },
    soul: {
        style: { colors: ["#f4ffff", "#b48cff"], middle: "#b4d8ff", symbols: ["", ""], direction: -1, motion: "ghost", letters: "float" },
        pairs: [["ruh", "soul"]], variants: ["souls"], nouns: "ruh",
    },
    drunk: {
        style: { colors: ["#ffecc4", "#aa73f6"], middle: "#e4a4c4", symbols: ["", ""], direction: -1, motion: "dizzy", letters: "sway" },
        pairs: [["sarhoş", "drunk"]], nouns: "sarhoş sarhoşluk sarhoşluğ",
    },
    life: {
        style: { colors: ["#f8ffdc", "#48b880"], middle: "#a4e88c", symbols: ["", ""], direction: -1, motion: "sprout", letters: "bloom" },
        pairs: [["hayat", "life"], ["yaşam", "living"], ["ömür", "lifetime"], ["hayatım boyunca", "all my life"], ["hayatta", "alive"]],
        variants: ["hayatım", "hayatımda", "ömür boyu", "ömrüm", "ömrünün sonuna kadar", "a whole lifetime", "my life", "new life", "lives",
            "live", "lived"],
        nouns: "hayat yaşam ömür ömr", verbs: "yaşa yaşat",
    },
    drug: {
        style: { colors: ["#f4e4ff", "#997afe"], middle: "#c08ffe", symbols: ["", ""], direction: 1, motion: "dizzy", letters: "glitch" },
        pairs: [["uyuşturucu", "drug"]], variants: ["drugs"], nouns: "uyuşturucu",
    },
    hand: {
        style: { colors: ["#ffe8d8", "#d484c4"], middle: "#f4b0b4", symbols: ["", ""], direction: -1, motion: "links", letters: "sway" },
        pairs: [["eller", "hands"]], variants: ["hand", "ellerim", "ellerin"],
    },
    tongue: {
        style: { colors: ["#ffdce0", "#ec588f"], middle: "#fc84a4", symbols: ["∼", "·"], direction: -1, motion: "trace", letters: "wave" },
        pairs: [["dilim", "tongue"]], variants: ["tongues"],
    },
    mouth: {
        style: { colors: ["#ffe8e0", "#d96b99"], middle: "#f0a0a4", symbols: ["", ""], direction: -1, motion: "kiss" },
        pairs: [["ağız", "mouth"]], variants: ["mouths"], nouns: "ağız ağz",
    },
    // Distance and discovery
    location: {
        style: { colors: ["#eafcff", "#8c94ff"], middle: "#a4d0ff", symbols: ["⌖", "⌖"], direction: -1, motion: "pulse" },
        pairs: [["nerede", "where"]],
    },
    empty: {
        style: { colors: ["#eceff6", "#8a95b0"], middle: "#b0b8cc", symbols: ["◌", "·"], direction: 1, motion: "contract", letters: "dissolve" },
        pairs: [["bomboş", "empty"], ["boşluk", "void"]], variants: ["içim boş", "emptiness", "hollow"], nouns: "boşluk boşluğ",
    },
    distance: {
        style: { colors: ["#f0f4ff", "#848ddf"], middle: "#b0b8ec", symbols: ["", ""], direction: -1, motion: "roadRush", letters: "stretch" },
        pairs: [["uzak", "far"]], variants: ["far away"], nouns: "uzak uzağ",
    },
    mystery: {
        style: { colors: ["#ece4ff", "#927ffb"], middle: "#b197fe", symbols: ["", ""], direction: -1, motion: "iris", letters: "sway" },
        pairs: [["gizem", "mystery"]], variants: ["mysteries", "mysterious"], nouns: "gizem",
    },
    blind: {
        style: { colors: ["#f0ecfa", "#978eba"], middle: "#ada4cd", symbols: ["", ""], direction: 1, motion: "blink", letters: "dissolve" },
        pairs: [["kör", "blind"]],
    },
    knowledge: {
        style: { colors: ["#fffbdc", "#7cc4c8"], middle: "#c8e4b8", symbols: ["", ""], direction: -1, motion: "dawnLight" },
        pairs: [["bilmek", "know"], ["anlamak", "understand"]],
        variants: ["biliyorum", "biliyorsun", "knew", "understood", "understanding", "understands",
            "knows", "knowing", "knowin'"], verbs: "anla",
    },
    discovery: {
        style: { colors: ["#e4fff4", "#6ca4f4"], middle: "#98e4dc", symbols: ["", ""], direction: -1, motion: "bullseye" },
        pairs: [["bulmak", "find"]], variants: ["buldum", "bulurum", "found",
            "finds", "finding", "findin'"],
    },
    mind: {
        style: { colors: ["#eef2ff", "#927ff9"], middle: "#b8b4f8", symbols: ["◌", "·"], direction: -1, motion: "orbit", letters: "float" },
        pairs: [["zihin", "mind"], ["düşünmek", "think"]], nouns: "zihin zihn",
        variants: ["thinking", "thinks", "thought", "thoughts", "overthinking", "düşünüyorum", "düşünüyorsun", "düşündüm", "düşündün"],
    },
    wanted: {
        style: { colors: ["#fff0d8", "#e06b75"], middle: "#f4b08c", symbols: ["", ""], direction: -1, motion: "bullseye", letters: "gather" },
        pairs: [["istedim", "wanted"]],
    },
    issue: {
        style: { colors: ["#fff4dc", "#c47ca4"], middle: "#ecb8a4", symbols: ["!", "·"], direction: 1, motion: "interrupted", letters: "shiver" },
        pairs: [["sorun", "issue"]], variants: ["issues"], nouns: "sorun",
    },
    fame: {
        style: { colors: ["#fffbd0", "#f484dc"], middle: "#ffc48c", symbols: ["", ""], direction: -1, motion: "camera", letters: "rise" },
        pairs: [["şöhret", "fame"]], variants: ["famous"], nouns: "şöhret",
    },
    playingCards: {
        style: { colors: ["#fff0f0", "#927ff9"], middle: "#f49cb0", symbols: ["", "♠"], direction: -1, motion: "deal", letters: "flip" },
        pairs: [["iskambil", "cards"]], variants: ["playing cards"],
    },
    sweater: {
        style: { colors: ["#fff4e4", "#bf7ca9"], middle: "#e8b4a8", symbols: ["", ""], direction: -1, motion: "stitch" },
        pairs: [["kazak", "sweater"]], variants: ["sweather", "sweaters"],
    },
    // Family and people
    boy: {
        style: { colors: ["#ecf8ff", "#7c90ec"], middle: "#a8ccf8", symbols: ["✧", "·"], direction: -1, motion: "glimmer", letters: "hop" },
        pairs: [["oğlan", "boy"]], variants: ["boys", "guy", "guys", "that guy"], nouns: "oğlan",
    },
    woman: {
        style: { colors: ["#fff0f0", "#bc80dc"], middle: "#f0b0cc", symbols: ["♀", "✧"], direction: -1, motion: "glimmer" },
        pairs: [["kadın", "woman"], ["hanımlar", "ladies"]], variants: ["women", "lady"], nouns: "kadın",
    },
    man: {
        style: { colors: ["#ecf6ff", "#7994d3"], middle: "#a8c4e8", symbols: ["♂", "✧"], direction: -1, motion: "glimmer" },
        pairs: [["adam", "man"]], variants: ["men"], nouns: "adam",
    },
    mother: {
        style: { colors: ["#fff0e0", "#dc7c9c"], middle: "#f8b8a8", symbols: ["", ""], direction: -1, motion: "heart", letters: "breathe" },
        pairs: [["anne", "mama"], ["annem", "my mum"]],
        variants: ["mother", "mom", "mommy", "mums", "your mum", "his mum", "her mum", "our mum", "dear mum", "mum and dad"], nouns: "anne",
    },
    father: {
        style: { colors: ["#ecf6fc", "#7a95cc"], middle: "#a8c0dc", symbols: ["", ""], direction: -1, motion: "umbrella" },
        pairs: [["baba", "father"], ["babacığım", "daddy"]], variants: ["dad", "fathers"], nouns: "baba",
    },
    people: {
        style: { colors: ["#f4f0ff", "#9289da"], middle: "#bcb4ec", symbols: ["", ""], direction: -1, motion: "links", letters: "wave" },
        pairs: [["insanlar", "people"]],
    },
    share: {
        style: { colors: ["#e8fff4", "#78acec"], middle: "#a4e0d8", symbols: ["◇", "◇"], direction: -1, motion: "split", letters: "part" },
        pairs: [["paylaş", "share"]], variants: ["sharing", "shared", "paylaşmak"],
    },
    // Action and conflict
    go: {
        style: { colors: ["#eeffdc", "#40bcb4"], middle: "#98e8ac", symbols: ["", ""], direction: -1, motion: "paperPlane", letters: "rush" },
        pairs: [["git", "go"], ["gitmek", "go away"]],
        variants: ["gidiş", "gidiyorum", "gidiyorsun", "gittim", "gittin", "gitti", "gideceğim", "going away", "went away",
            "goes", "went", "going", "goin'"], nouns: "gidiş",
    },
    good: {
        style: { colors: ["#f4ffd4", "#68c48c"], middle: "#b4eca0", symbols: ["", "✓"], direction: -1, motion: "verdict", letters: "hop" },
        pairs: [["iyi", "good"], ["iyiye", "for the better"], ["iyiye gitmek", "get better"]],
        variants: ["iyiye gidiyor", "changed for the better"],
    },
    bad: {
        style: { colors: ["#ffe0d8", "#de6891"], middle: "#f58585", symbols: ["", "×"], direction: 1, motion: "verdict", letters: "sink" },
        pairs: [["kötü", "bad"], ["kötüye", "for the worse"], ["kötüye gitmek", "get worse"]],
        variants: ["kötüye gidiyor", "changed for the worse"],
    },
    vampire: {
        style: { colors: ["#f8dce0", "#cf7496"], middle: "#fe7b8f", symbols: ["", ""], direction: 1, motion: "wings", letters: "melt" },
        pairs: [["vampir", "vampire"]], variants: ["vampires", "dracula"], nouns: "vampir",
    },
    revenge: {
        style: { colors: ["#ffe4cc", "#ea6175"], middle: "#fe8168", symbols: ["", ""], direction: -1, motion: "clash", letters: "ignite" },
        pairs: [["intikam", "revenge"]], nouns: "intikam",
    },
    surrender: {
        style: { colors: ["#ffece0", "#968dc0"], middle: "#c8acc0", symbols: ["", ""], direction: 1, motion: "sailFlag", letters: "sink" },
        pairs: [["pes etmek", "surrender"], ["teslim olmak", "give in"], ["nafile", "in vain"], ["boyun eğmek", "bow down"]],
        variants: ["pes ettim", "teslim oldum", "surrendered", "boşuna", "beyhude", "boyun eğdim", "boyun eğmem",
            "surrenders", "surrendering", "surrenderin'"], nouns: "teslimiyet",
    },
    caught: {
        style: { colors: ["#ffeed4", "#be75c7"], middle: "#e8b098", symbols: ["", ""], direction: 1, motion: "bars", letters: "shrink" },
        pairs: [["yakalandım", "caught"]], variants: ["yakalandı", "yakaladım",
            "catch", "catches", "catching", "catchin'"],
    },
    trouble: {
        style: { colors: ["#fff0c8", "#f7516e"], middle: "#ff9c68", symbols: ["", ""], direction: 1, motion: "crack", letters: "shake" },
        pairs: [["bela", "trouble"]], nouns: "bela",
    },
    arrow: {
        style: { colors: ["#fff6dc", "#c4854e"], middle: "#ecc08c", symbols: ["", ""], direction: -1, motion: "bullseye", letters: "rush" },
        pairs: [["ok", "arrow"], ["oklar", "arrows"]], nouns: "ok",
    },
    pirate: {
        style: { colors: ["#f8f0dc", "#7697c7"], middle: "#a8b8c8", symbols: ["", ""], direction: -1, motion: "sailFlag", letters: "wave" },
        pairs: [["korsan", "pirate"], ["korsan gemisi", "pirate ship"], ["korsan bayrağı", "pirate flag"]],
        variants: ["pirates", "korsanlar", "deniz korsanı", "jolly roger"],
        nouns: "korsan", nounPhrases: [["korsan", "gemi bayrak bayrağ"]],
    },
    ugly: {
        style: { colors: ["#f0f4d4", "#919a75"], middle: "#b0b484", symbols: ["", ""], direction: 1, motion: "dizzy", letters: "crumble" },
        pairs: [["çirkin", "ugly"]], nouns: "çirkin çirkinlik çirkinliğ",
    },
    // Speech and replies
    speak: {
        style: { colors: ["#e4fcf8", "#888cf0"], middle: "#a4c8ec", symbols: ["", ""], direction: -1, motion: "chat", letters: "wave" },
        pairs: [["konuş", "speak"], ["söyle", "tell"], ["bana söyle", "tell me"]],
        variants: ["speaking", "konuşmak", "konuşuyor", "konuşuyorum", "konuşuyorsun", "told", "telling", "tell the truth", "doğruyu söyle",
            "speaks", "spoke", "tells", "say", "says", "said", "saying", "sayin'", "talk", "talks", "talked", "talking", "talkin'"],
        verbs: "söyle",
    },
    name: {
        style: { colors: ["#fff4e0", "#a488d4"], middle: "#dcbccc", symbols: ["", "·"], direction: -1, motion: "chalk" },
        pairs: [["isim", "name"]], variants: ["adım", "names"], nouns: "isim ism",
    },
    number: {
        style: { colors: ["#ecfcff", "#7898dc"], middle: "#a8c8f0", symbols: ["#", "·"], direction: -1, motion: "steps", letters: "flip" },
        pairs: [["sayı", "number"]], variants: ["numara", "numbers"], nouns: "sayı numara",
    },
    yes: {
        style: { colors: ["#f0ffd8", "#44c484"], middle: "#a8ec9c", symbols: ["", "✓"], direction: -1, motion: "verdict", letters: "hop" },
        pairs: [["evet", "yes"]], variants: ["yeah", "yeah yeah", "yeah, yeah"],
    },
    no: {
        style: { colors: ["#ffe4dc", "#fa4b74"], middle: "#fc8c8c", symbols: ["", "×"], direction: 1, motion: "verdict", letters: "shake" },
        pairs: [["hayır", "no"]], variants: ["no, no", "no, no, no", "can't", "cannot", "can not", "couldn't", "won't"],
    },
    blah: {
        style: { colors: ["#f0ecfc", "#958bcb"], middle: "#b8b0dc", symbols: ["", ""], direction: -1, motion: "chat", letters: "hop" },
        pairs: [], variants: ["blah", "blah, blah", "blah, blah, blah"],
    },
    // Taste and texture
    cute: {
        style: { colors: ["#fff0f4", "#ec88c0"], middle: "#ffb8d0", symbols: ["", ""], direction: -1, motion: "heart", letters: "hop" },
        pairs: [["sevimli", "cute"]],
    },
    sweet: {
        style: { colors: ["#fffbd8", "#ec84b4"], middle: "#fcc4b8", symbols: ["◆", "✧"], direction: -1, motion: "gloss", letters: "bloom" },
        pairs: [["tatlı", "sweet"]], nouns: "tatlı",
    },
    lips: {
        style: { colors: ["#ffe4e8", "#f44e8d"], middle: "#f88ca4", symbols: ["", ""], direction: -1, motion: "kiss" },
        pairs: [["dudaklar", "lips"]], variants: ["dudak", "lip"], nouns: "dudak dudağ",
    },
    lick: {
        style: { colors: ["#ffe4e8", "#e26396"], middle: "#f4a0b8", symbols: ["∿", "·"], direction: -1, motion: "trace", letters: "wave" },
        pairs: [["yalamak", "lick"]], variants: ["licking", "licked"],
    },
    water: {
        style: { colors: ["#e4ffff", "#399ce5"], middle: "#8cdcf0", symbols: ["", ""], direction: -1, motion: "riverFlow", letters: "wave" },
        pairs: [["su", "water"]], nouns: "su",
    },
    droplet: {
        style: { colors: ["#ecffff", "#4d96f2"], middle: "#98d0f4", symbols: ["", ""], direction: 1, motion: "tear" },
        pairs: [["damla", "drop"], ["damlalar", "droplets"]], variants: ["droplet",
            "drops", "dropped", "dropping", "droppin'"], nouns: "damla",
    },
    // Counting
    one: {
        style: { colors: ["#fff8dc", "#ff8858"], middle: "#ffc890", symbols: ["1", ""], direction: -1, motion: "numeral", letters: "rise" },
        pairs: [], variants: ["one"],
    },
    two: {
        style: { colors: ["#e8fff8", "#50b4cc"], middle: "#98e4dc", symbols: ["2", ""], direction: -1, motion: "numeral", letters: "hop" },
        pairs: [["iki", "two"]],
    },
    three: {
        style: { colors: ["#f8ecff", "#9d78fe"], middle: "#cca8ff", symbols: ["3", ""], direction: -1, motion: "numeral", letters: "hop" },
        pairs: [["üç", "three"]],
    },
    // World and places
    world: {
        style: { colors: ["#e8ffec", "#6391f5"], middle: "#8cccdc", symbols: ["◍", "·"], direction: -1, motion: "orbit" },
        pairs: [["dünya", "world"]],
        variants: ["worlds", "the world", "whole world", "dünyalar", "tüm dünya", "bütün dünya", "koca dünya"], nouns: "dünya",
    },
    scenery: {
        style: { colors: ["#f4ffec", "#78a4c4"], middle: "#a8dcc4", symbols: ["", ""], direction: -1, motion: "terrain" },
        pairs: [["manzara", "view"]],
        variants: ["landscape", "landscapes", "scenery", "the view", "manzaralar"], nouns: "manzara",
    },
    everything: {
        style: { colors: ["#fffff0", "#ff9c5c"], middle: "#ffdc8c", symbols: ["✷", "·"], direction: -1, motion: "radiance", letters: "bloom" },
        pairs: [["her şey", "everything"]],
        variants: ["everything's", "everythings", "everthing", "everthings", "everthing's", "her şeyim", "her şeyi", "her şeyimsin",
            "her şeyden", "her şeye", "herşey", "herşeyi", "herşeyim"],
    },
    colour: {
        style: { colors: ["#fec6d0", "#7cbcff"], middle: "#ffe48c", symbols: ["", ""], direction: -1, motion: "paint", letters: "flip" },
        pairs: [["renk", "colour"]],
        variants: ["color", "colors", "colours", "colorful", "colourful", "renkler", "renkli", "rengi", "rengim", "renkleri", "renksiz", "colorless"],
        nouns: "renk reng",
    },
    balance: {
        style: { colors: ["#f4f8ff", "#9498d4"], middle: "#bccce8", symbols: ["⚖", "="], direction: -1, motion: "converge", letters: "sway" },
        pairs: [["denk", "match"], ["denge", "balance"]],
        variants: ["denk gelmek", "denk geldi", "denk gelmedi", "dengi", "dengim", "dengin", "dengesiz", "balanced", "even",
            "matched", "matching", "matchin'"],
        nouns: "denge",
    },
    cunning: {
        style: { colors: ["#fff0d0", "#d97745"], middle: "#e8a864", symbols: ["◐", "·"], direction: 1, motion: "mirage", letters: "flip" },
        pairs: [["kurnaz", "sly"], ["tilki", "fox"]],
        variants: ["kurnazlık", "kurnazsın", "kurnazım", "cunning", "sneaky", "foxy", "tilkiler"], nouns: "kurnaz tilki",
    },
    tightrope: {
        style: { colors: ["#fff8e0", "#ab79e5"], middle: "#dcbce0", symbols: ["─", "·"], direction: -1, motion: "steps", letters: "sway" },
        pairs: [["cambaz", "acrobat"], ["ip cambazı", "tightrope walker"], ["ip", "rope"]],
        variants: ["cambazlar", "cambazım", "cambazsın", "ipte", "ip üstünde", "ipin ucu", "ipe", "tightrope", "ropes", "acrobats"],
        nouns: "cambaz",
    },
    restless: {
        style: { colors: ["#fff0d8", "#e55aa9"], middle: "#f49c94", symbols: ["", ""], direction: -1, motion: "electric", letters: "shake" },
        pairs: [["uslanmaz", "incorrigible"]],
        variants: ["uslanmam", "uslanmadın", "uslanmadım", "uslanmıyor", "uslanmıyorum", "uslanmayacak", "uslanmayacağım", "restless", "untamed"],
    },
    more: {
        style: { colors: ["#f8ffff", "#78a0ff"], middle: "#b4d4ff", symbols: ["+", "+"], direction: -1, motion: "pulse", letters: "stretch" },
        pairs: [["daha fazla", "more"]], variants: ["more and more", "much more", "some more", "daha da", "dahası"],
    },
    square: {
        style: { colors: ["#f8faff", "#888cdd"], middle: "#b8c4f0", symbols: ["□", "■"], direction: -1, motion: "frame" },
        pairs: [["kare", "square"]], variants: ["squares", "kareler", "dörtgen", "back to square one"],
    },
    battery: {
        style: { colors: ["#f4ffdc", "#44b45c"], middle: "#9ce488", symbols: ["", ""], direction: -1, motion: "bars", letters: "rise" },
        pairs: [["pil", "battery"], ["şarj", "charge"]],
        variants: ["batteries", "batarya", "low battery", "şarjım", "şarjım bitti", "pilim bitti", "recharge", "recharged", "charged"],
        nouns: "pil batarya",
    },
    brick: {
        style: { colors: ["#ffe4d4", "#da755c"], middle: "#f08c6c", symbols: ["▤", "▦"], direction: 1, motion: "steps", letters: "fall" },
        pairs: [["tuğla", "brick"]], variants: ["bricks", "brick by brick", "tuğlalar", "tuğla tuğla"], nouns: "tuğla",
    },
    butter: {
        style: { colors: ["#fffff0", "#e8bc40"], middle: "#fce890", symbols: ["◆", "·"], direction: -1, motion: "gloss", letters: "melt" },
        pairs: [["tereyağı", "butter"]], variants: ["buttery", "smooth like butter", "tereyağ", "yağ gibi", "butterfingers"],
    },
    blade: {
        style: { colors: ["#ffffff", "#7f96bf"], middle: "#b8c8e0", symbols: ["", ""], direction: 1, motion: "clash", letters: "part" },
        pairs: [["bıçak", "knife"], ["maket bıçağı", "box cutter"], ["kesici", "cutter"]],
        variants: ["cutter", "cutters", "box cutter", "knives", "blade", "blades", "razor", "jilet"], nouns: "bıçak bıçağ",
    },
    viceVersa: {
        style: { colors: ["#f0f8ff", "#b088e8"], middle: "#b0c8f0", symbols: ["⇄", "⇆"], direction: -1, motion: "spin", letters: "flip" },
        pairs: [["tam tersi", "vice versa"]], variants: ["vise versa", "viceversa", "ya da tam tersi", "or vice versa", "tersine"],
    },
    bubbles: {
        style: { colors: ["#f4ffff", "#98b0f8"], middle: "#b0e4fc", symbols: ["○", "◦"], direction: -1, motion: "submerge", letters: "float" },
        pairs: [["baloncuk", "bubble"], ["köpük", "foam"]],
        variants: ["bubbles", "bubbly", "baloncuklar", "sabun köpüğü", "köpükler"], nouns: "baloncuk köpük köpüğ",
    },
    // Letters burst apart and scatter, then come back together.
    explosion: {
        style: { colors: ["#fffbd0", "#fd4f3b"], middle: "#ffb048", symbols: ["✷", "✹"], direction: 1, motion: "shards", letters: "explode" },
        pairs: [["patlama", "explosion"], ["patla", "explode"]],
        variants: ["patlak", "patlamak", "explodes", "exploded", "exploding", "explosions", "explosive", "blow up", "blew up", "boom", "kaboom",
            "burst", "bursts", "bursting", "burstin'", "pop", "pops", "popped", "popping", "poppin'"],
        verbs: "patla patlat",
    },
    ...expandedLyricThemes,
} as const satisfies Record<string, LyricThemeEntry>;
