import { expandedLyricThemes } from "./lyricExpansion";

export { expandedLyricThemes };

type SymbolMotion = "converge" | "split" | "interrupted" | "wave" | "pulse" | "beat" | "trace" | "contract" |
    "ripple" | "sweep" | "scan" | "orbit" | "spin" | "steady" | "frame" | "mirage" | "fade" |
    "knot" | "unravel" | "flutter" | "hinge" | "envelope" | "steps" | "drop" | "glimmer" | "ink" | "numeral" | "radiance" |
    "flame" | "frost" | "footsteps" | "headlights" | "lift" | "crescent" | "gloss" | "halo" | "embers" |
    "shards" | "submerge" | "electric" | "rebirth" | "sprout" | "pluck" | "iris" | "facets" | "interference" |
    "gravity" | "spiral" | "stitch" | "terrain" | "riverFlow" |
    "drizzle" | "pageTurn" | "bars" | "boxOpen" | "giftBox" | "chalk" | "lossFade" | "sailFlag" |
    "voiceWave" | "eraseSweep" | "dawnLight" | "connector" | "calligraphy" | "explode";

export type LyricThemeStyle = {
    colors: readonly [string, string];
    symbols: readonly [string, string];
    direction: -1 | 1;
    middle?: string;
    motion?: SymbolMotion;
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
        style: { colors: ["#eee1ff", "#be9eff"], symbols: ["✦", "✧"], direction: -1, motion: "converge" },
        pairs: [["özledim", "I miss you"], ["hasret", "longing"], ["geri dön", "come back"],
            ["bekle beni", "wait for me"], ["aklımdasın", "on my mind"], ["kavuşmak", "reunite"]],
        variants: ["özlüyorum", "özlemişim", "özledin", "özlemişsin", "özledik", "özlemek", "özlem", "kavuştuk", "kavuşacağız", "geri döndün", "hasret çekmek", "you miss me", "missing you", "vuslat"],
        nouns: "hasret özlem vuslat", verbs: "özle kavuş",
    },
    // Separation
    breakup: {
        style: { colors: ["#ffd9e8", "#ca9ede"], symbols: ["◇", "◆"], direction: 1, motion: "split" },
        pairs: [["ayrılık", "breakup"], ["kırık kalp", "broken heart"], ["beni terk ettin", "you left me"],
            ["sil beni", "erase me"], ["vazgeçmek", "give up"]],
        variants: ["kırık kalbim", "vazgeçtim", "vazgeçtin", "gave up", "hicran", "firkat", "firak", "ayrıldık", "ayrılmak"],
        nouns: "ayrılık ayrılığ hicran firkat firak", verbs: "ayrıl vazgeç",
    },
    unfinished: {
        style: { colors: ["#ffdce7", "#bb9cdb"], symbols: ["━", "━"], direction: 1, motion: "interrupted" },
        pairs: [["yarım kaldık", "we never finished"]],
        variants: ["yarım kaldı"],
    },
    // Recovery
    healing: {
        style: { colors: ["#cbffdf", "#ffd991"], symbols: ["╱", "╲"], direction: -1, motion: "converge" },
        pairs: [["iyileşmek", "heal"], ["yara izi", "scar"], ["affet beni", "forgive me"],
            ["yeniden başla", "start over"], ["barışmak", "make peace"], ["kendine gel", "pull yourself together"]],
        variants: ["iyileştim", "iyileşiyorum", "yara izim", "yara izleri", "scars", "affedin beni", "barıştık", "barışalım", "yeniden başladım"],
    },
    // Intimacy
    closeness: {
        style: { colors: ["#ffe4cb", "#f8a9cf"], symbols: ["♡", "✧"], direction: -1, motion: "converge" },
        pairs: [["biriciğim", "my one and only"], ["yanımda kal", "stay with me"], ["göz göze", "eye to eye"],
            ["ellerini tutmak", "hold your hand"], ["ruh eşim", "my soulmate"], ["ilk öpücük", "first kiss"],
            ["arkadaştan fazlası", "more than friends"]],
        variants: ["biriciğime", "yanımda kaldın", "ellerini tuttum", "elini tutmak", "ruh eşime", "ilk öpücüğüm", "ilk öpücüğümüz"],
    },
    hold: {
        style: { colors: ["#ffefda", "#c3b0ee"], symbols: ["⌒", "⌣"], direction: -1, motion: "converge" },
        pairs: [["tutunmak", "hold on"], ["sıkı tut", "hold tight"], ["elimi tut", "hold my hand"]],
        variants: ["hold", "held", "holding on", "hold onto me", "tutun", "tutundum", "tutunuyorum"], verbs: "tutun",
    },
    romance: {
        style: { colors: ["#ffe1eb", "#ed91bd"], symbols: ["♡", "✧"], direction: -1, motion: "converge" },
        pairs: [["romantizm", "romance"]], variants: ["romantic"], nouns: "romantizm",
    },
    lover: {
        style: { colors: ["#fff1f4", "#f29bc3"], middle: "#ffc4dc", symbols: ["♡", "♡"], direction: -1, motion: "knot" },
        pairs: [["sevgili", "lover"], ["sevgilim", "my lover"], ["yâr", "beloved"], ["biricik sevgilim", "dearest love"]],
        variants: ["lovers", "secret lover", "lovers' eyes", "yârim", "can yoldaşım", "canan", "cânân", "yaren", "yâren", "meftun", "meftûn"],
        nouns: "sevgili yâr canan cânân yaren yâren meftun meftûn",
    },
    heartache: {
        style: { colors: ["#ffdfeb", "#b38cce"], symbols: ["╱", "╲"], direction: 1, motion: "split" },
        pairs: [["kalp ağrısı", "heartache"], ["gönül yarası", "heartbreak"], ["kırıldım", "I’m hurt"]],
        variants: ["kalbimi kırdın", "brokenhearted", "heartbreaks", "gönlüm kırık", "kırgın", "kırgınım", "kırgınlığım", "kayıp kalp"],
        nouns: "kırgın kırgınlık kırgınlığ",
    },
    yearning: {
        style: { colors: ["#f5dfff", "#b7a1d9"], symbols: ["◌", "·"], direction: -1, motion: "ripple" },
        pairs: [["gönül", "heart and soul"], ["içim sızlıyor", "my heart aches"], ["bağrına basmak", "hold close to the chest"]],
        variants: ["gönlüm", "gönlünde", "burning desire", "yearning", "sîneme", "sineme", "bağrım", "bağrına bastım"],
        nouns: "gönül gönl sine sîne bağr",
    },
    close: {
        style: { colors: ["#ffe8dd", "#c7b4f5"], symbols: ["›", "‹"], direction: -1, motion: "converge" },
        pairs: [["yakın", "close"]], variants: ["closer"],
    },
    // Breath and voice
    breath: {
        style: { colors: ["#e5f9ff", "#a2cff4"], symbols: ["∿", "·"], direction: -1, motion: "wave" },
        pairs: [["nefes", "breath"], ["nefes almak", "breathe"]], variants: ["breathes", "breathed", "breathing"], nouns: "nefes",
    },
    heartbeat: {
        style: { colors: ["#dcefff", "#9ebcf7"], symbols: ["◌", "·"], direction: -1, motion: "pulse" },
        pairs: [["nabız", "pulse"], ["kalp atışı", "heartbeat"]],
        variants: ["kalp atışım", "kalp atışları", "heartbeats", "beating", "heart beating", "beating heart", "heart is beating", "heart beats"],
        nouns: "nabız nabz",
    },
    whisper: {
        style: { colors: ["#ecf8ff", "#afcbe9"], symbols: ["─", ""], direction: -1, motion: "trace" },
        pairs: [["fısıltı", "whisper"]], variants: ["fısıldadın", "fısıldamak", "whispers", "whispered"], nouns: "fısıltı",
    },
    scream: {
        style: { colors: ["#e9f6ff", "#91b9ff"], symbols: ["│", ""], direction: -1, motion: "trace" },
        pairs: [["çığlık", "scream"], ["feryat", "wail"]],
        variants: ["screams", "screaming", "wailing", "feryat etmek", "feryadım"], nouns: "çığlık çığlığ feryat feryad",
    },
    listen: {
        style: { colors: ["#d7fff7", "#91c7ef"], symbols: ["◌", ""], direction: -1, motion: "ripple" },
        pairs: [["dinle", "listen"]], variants: ["listening", "dinliyorum"],
    },
    loud: {
        style: { colors: ["#ffdcc4", "#ff958d"], symbols: ["≋", "✹"], direction: -1, motion: "beat" },
        pairs: [["yüksek sesle", "loud"]], variants: ["louder", "out loud"],
    },
    silence: {
        style: { colors: ["#e2edff", "#a4b2da"], symbols: ["○", ""], direction: 1, motion: "contract" },
        pairs: [["sessizlik", "silence"], ["sükût", "stillness"]],
        variants: ["sükut", "sükûn", "sükun", "sessiz", "silent"], nouns: "sessizlik sessizliğ sükût sükut sükûn sükun",
    },
    // Light and shadow
    shadow: {
        style: { colors: ["#e3e9fa", "#a5aecf"], symbols: ["◒", "·"], direction: 1, motion: "fade" },
        pairs: [["karanlık", "darkness"], ["gölge", "shadow"], ["silüet", "silhouette"]],
        variants: ["siluet", "shadows", "silhouettes", "zifir", "zifiri karanlık", "pitch black"], nouns: "karanlık karanlığ gölge silüet siluet",
    },
    reflection: {
        style: { colors: ["#eff5ff", "#a4b5ed"], symbols: ["◇", "◇"], direction: -1, motion: "split" },
        pairs: [["yansıma", "reflection"], ["ayna", "mirror"]],
        variants: ["reflections", "mirrors"], nouns: "yansıma ayna",
    },
    spark: {
        style: { colors: ["#f8fcff", "#a9c4f9"], symbols: ["╱", ""], direction: -1, motion: "trace" },
        pairs: [["kıvılcım", "spark"]], variants: ["sparks"], nouns: "kıvılcım",
    },
    illumination: {
        style: { colors: ["#fff9d1", "#ffd388"], symbols: ["✦", "·"], direction: -1, motion: "glimmer" },
        pairs: [["ışık", "light"], ["ışıklar", "lights"]], nouns: "ışık ışığ",
    },
    // Weather and horizon
    mist: {
        style: { colors: ["#f8fbff", "#c3d7e4"], symbols: ["∿", "·"], direction: -1, motion: "fade" },
        pairs: [["sis", "fog"], ["çiy", "dew"]], nouns: "sis çiy",
    },
    wind: {
        style: { colors: ["#e6ffff", "#9cb6db"], symbols: ["≋", "·"], direction: -1, motion: "sweep" },
        pairs: [["rüzgâr", "wind"], ["fırtına", "storm"], ["kasırga", "hurricane"], ["meltem", "breeze"], ["hava", "air"]],
        variants: ["rüzgar", "storms", "hurricanes", "tornado", "breezes", "sabah meltemi"], nouns: "rüzgâr rüzgar fırtına kasırga meltem",
    },
    rainbow: {
        style: { colors: ["#ffd5aa", "#9ab4ff"], middle: "#a9f3ca", symbols: ["⌒", "✦"], direction: -1, motion: "wave" },
        pairs: [["gökkuşağı", "rainbow"]], variants: ["gök kuşağı", "rainbows"], nouns: "gökkuşağ",
    },
    sunset: {
        style: { colors: ["#ffbea0", "#b29aff"], symbols: ["◓", "─"], direction: 1, motion: "fade" },
        pairs: [["gün batımı", "sunset"], ["akşam", "evening"], ["alacakaranlık", "twilight"]],
        variants: ["gün batımında", "gün batımını", "sunsets", "dusk"], nouns: "akşam alacakaranlık alacakaranlığ",
    },
    weather: {
        style: { colors: ["#f6e8bd", "#9bc8f3"], symbols: ["☀", "☁"], direction: -1, motion: "sweep" },
        pairs: [["hava durumu", "weather"]],
    },
    seasons: {
        style: { colors: ["#b8eac6", "#acc8ff"], middle: "#ffdba4", symbols: ["◔", "✧"], direction: -1, motion: "spin" },
        pairs: [["mevsim", "season"], ["mevsimler", "seasons"]], nouns: "mevsim",
    },
    sunlight: {
        style: { colors: ["#fff8d2", "#ffb97b"], middle: "#ffe7a3", symbols: ["✧", "·"], direction: -1, motion: "radiance" },
        pairs: [["güneş", "sun"], ["güneş ışığı", "sunlight"], ["gün ışığı", "daylight"]],
        variants: ["güneş ışığında", "sunshine", "daybreak", "sunlit", "seher", "seher vakti", "güneşim"], nouns: "güneş seher",
    },
    sky: {
        style: { colors: ["#e8faff", "#a7b6ff"], symbols: ["⌒", "✧"], direction: -1, motion: "lift" },
        pairs: [["gökyüzü", "sky"], ["bulut", "cloud"], ["ufuk", "horizon"]],
        variants: ["gök", "skies", "clouds", "horizons", "bulutların üstünde", "above the clouds"],
        nouns: "gökyüzü gökyüz gök göğ bulut ufuk ufuğ",
    },
    // Sea
    sea: {
        style: { colors: ["#b9fff0", "#79c9eb"], symbols: ["∿", "◌"], direction: -1, motion: "wave" },
        pairs: [["dalga", "wave"], ["kıyı", "shore"], ["okyanus", "ocean"], ["gelgit", "tide"], ["su altında", "underwater"]],
        variants: ["waves", "shores", "oceans", "tides", "su altındaki", "derya deniz", "engin deniz", "deniz derya", "deniz", "sea", "seas", "seaside"],
        nouns: "dalga kıyı okyanus gelgit deniz",
    },
    depth: {
        style: { colors: ["#b8edfa", "#9298ff"], symbols: ["⌄", "·"], direction: 1, motion: "drop" },
        pairs: [["derin", "deep"]], variants: ["derin derin", "deeper", "deepest"], nouns: "derin derinlik derinliğ",
    },
    lighthouse: {
        style: { colors: ["#ccfff2", "#89ddff"], symbols: ["", ""], direction: -1, motion: "scan" },
        pairs: [["deniz feneri", "lighthouse"]], variants: ["deniz fenerinde", "deniz fenerinin", "deniz fenerleri", "lighthouses"],
    },
    // Sky
    eclipse: {
        style: { colors: ["#f1edff", "#a1a5ef"], symbols: ["☾", "·"], direction: -1, motion: "fade" },
        pairs: [["tutulma", "eclipse"]], variants: ["eclipses", "ay tutulması", "güneş tutulması"], nouns: "tutulma",
    },
    moonlight: {
        style: { colors: ["#eff7ff", "#9fafff"], middle: "#d4bcff", symbols: ["☾", "·"], direction: -1, motion: "crescent" },
        pairs: [["ay ışığı", "moonlight"], ["dolunay", "full moon"], ["mehtap", "moonshine"], ["hilal", "crescent moon"]],
        variants: ["ay ışığında", "ay ışığının", "ay ışığına", "ay ışığını", "ay ışığıyla", "moon", "moons", "moonlit", "moon-lit", "full moons", "ay doğdu", "aya bak", "mâhtâb"],
        nouns: "dolunay mehtap mehtab hilal",
    },
    candle: {
        style: { colors: ["#fff4d0", "#ff9b69"], middle: "#ffd984", symbols: ["", ""], direction: -1, motion: "flame" },
        pairs: [["mum", "candle"], ["mum ışığı", "candlelight"], ["mum yakmak", "light a candle"]],
        variants: ["mum ışığında", "mum yaktım", "mumları söndür", "candles", "candlelit", "lit a candle", "şem", "çıra", "çıra ateşi"],
        nouns: "mum çıra",
    },
    comet: {
        style: { colors: ["#ebecff", "#9da4f9"], symbols: ["✦", "╱"], direction: -1, motion: "sweep" },
        pairs: [["kuyruklu yıldız", "comet"]], variants: ["kuyruklu yıldızlar", "kuyruklu yıldızın", "comets"],
    },
    orbit: {
        style: { colors: ["#e5e8ff", "#a3a0ef"], symbols: ["✦", ""], direction: -1, motion: "orbit" },
        pairs: [["galaksi", "galaxy"], ["yörünge", "orbit"]], variants: ["galaxies", "orbits"], nouns: "galaksi yörünge",
    },
    // City and roads
    neon: {
        style: { colors: ["#ffadf0", "#97bcff"], symbols: ["╱", "▪"], direction: -1, motion: "trace" },
        pairs: [["neon", "neon"], ["sokak lambası", "streetlight"], ["arka sokak", "backstreet"], ["şehir ışıkları", "city lights"]],
        variants: ["neon ışıkları", "sokak lambaları", "arka sokaklar", "streetlights", "backstreets"], nouns: "neon",
    },
    train: {
        style: { colors: ["#ffc8f5", "#92bcff"], symbols: ["━", "·"], direction: -1, motion: "sweep" },
        pairs: [["son tren", "last train"]], variants: ["son trene", "son treni", "son trende"],
    },
    redLight: {
        style: { colors: ["#ffd1d2", "#ff777f"], symbols: ["●", ""], direction: 1, motion: "steady" },
        pairs: [["kırmızı ışık", "red light"]], variants: ["kırmızı ışıkta", "kırmızı ışığı", "red lights"],
    },
    ride: {
        style: { colors: ["#e6fcff", "#82acf7"], middle: "#aff0ea", symbols: ["", ""], direction: -1, motion: "headlights" },
        pairs: [["gece sürüşü", "night drive"], ["bir tur at", "go for a ride"], ["benimle sür", "ride with me"], ["yola çık", "hit the road"]],
        variants: ["ride", "rides", "riding", "ridin'", "rode", "riding with you", "ride or die", "road trip", "long drive", "gece sürüşünde", "yola çıktım", "yola çıktık", "yollardayım", "yollardayız"],
    },
    footsteps: {
        style: { colors: ["#ecffec", "#9ccde3"], symbols: ["", ""], direction: -1, motion: "footsteps" },
        pairs: [["yürümek", "walk"], ["yürü benimle", "walk with me"], ["ayak sesi", "footstep"]],
        variants: ["yürü", "birlikte yürüyelim", "yürüyüş", "yürüyüşe", "ayak sesleri", "walks", "walked", "walking", "walkin'", "walk away", "walking away", "footsteps"],
        nouns: "yürüyüş", verbs: "yürü",
    },
    ascent: {
        style: { colors: ["#defff6", "#a1b7ff"], middle: "#bcdefe", symbols: ["", "✦"], direction: -1, motion: "lift" },
        pairs: [["yükselmek", "rise"], ["yükseklere", "up high"], ["uçmak", "fly"], ["çok yüksek", "so high"]],
        variants: ["high", "higher", "get high", "getting high", "fly high", "sky high", "rising", "flying", "flew", "uç", "yüksekte", "yüksel", "havalanmak", "havalandım"],
        nouns: "yükseklik yüksekliğ", verbs: "uç yüksel havalan",
    },
    road: {
        style: { colors: ["#edeaff", "#b1acd9"], symbols: ["╱", "·"], direction: -1, motion: "sweep" },
        pairs: [["yol", "road"], ["sokak", "street"], ["şehir", "city"], ["yolculuk", "journey"]],
        variants: ["roads", "streets", "cities", "journeys", "uzun yol", "on the road"], nouns: "yol sokak sokağ şehir şehr yolculuk yolculuğ",
    },
    // Memory
    memory: {
        style: { colors: ["#fff0d0", "#cfad7e"], symbols: ["·", "✧"], direction: 1, motion: "fade" },
        pairs: [["hatıra", "memory"], ["unutma", "don’t forget"], ["dün", "yesterday"], ["eskiden", "back then"], ["iz bıraktın", "you left a mark"]],
        variants: ["hatıralar", "memories", "unutmayın", "iz bıraktı", "yadigâr", "yadigar", "keepsake", "keepsakes"],
        nouns: "hatıra yadigâr yadigar",
    },
    forget: {
        style: { colors: ["#e6e0ff", "#a8a5ca"], symbols: ["⋯", "·"], direction: 1, motion: "unravel" },
        pairs: [["unutmak", "forget"]], variants: ["unut", "forgets", "forgetting", "forgot", "unuttum", "unutuyorum", "unutuyor"],
    },
    photograph: {
        style: { colors: ["#fff1d6", "#d5b586"], symbols: ["", ""], direction: -1, motion: "frame" },
        pairs: [["fotoğraf", "photograph"]], variants: ["photos", "photo", "photographs"], nouns: "fotoğraf",
    },
    replay: {
        style: { colors: ["#fff2e1", "#aeafea"], symbols: ["↶", "✧"], direction: 1, motion: "unravel" },
        pairs: [["geçmiş", "the past"], ["geriye sar", "rewind"], ["bir zamanlar", "once upon a time"]],
        variants: ["rewinding", "geri sarmak", "eski günler", "old days", "back in time"], nouns: "geçmiş",
    },
    picture: {
        style: { colors: ["#fff0cf", "#d6b6f3"], symbols: ["", "✧"], direction: -1, motion: "frame" },
        pairs: [["resim", "picture"], ["resimler", "pictures"]], nouns: "resim resm",
    },
    // Dream and unease
    unease: {
        style: { colors: ["#eadcff", "#b2a1d6"], symbols: ["◌", "·"], direction: -1, motion: "fade" },
        pairs: [["kâbus", "nightmare"], ["hayalet", "ghost"]],
        variants: ["kabus", "nightmares", "ghosts"], nouns: "kâbus kabus hayalet",
    },
    mirage: {
        style: { colors: ["#e7e3ff", "#b396d7"], middle: "#dfb7e5", symbols: ["∿", "·"], direction: -1, motion: "mirage" },
        pairs: [["serap", "mirage"], ["yanılsama", "illusion"]], variants: ["mirages", "illusions"], nouns: "serap serab yanılsama",
    },
    echo: {
        style: { colors: ["#ece3ff", "#ad9be7"], symbols: ["", ""], direction: -1, motion: "ripple" },
        pairs: [["yankı", "echo"]], variants: ["echoes", "echoing", "yankılandı", "yankılanıyor"], nouns: "yankı",
    },
    secret: {
        style: { colors: ["#eadcff", "#b79fcf"], symbols: ["⚿", "·"], direction: 1, motion: "fade" },
        pairs: [["sır", "secret"]], variants: ["secrets", "kimseler duymasın", "söyleme bilmesinler", "keep it a secret"],
        nouns: "sır sırr",
    },
    fear: {
        style: { colors: ["#ecedff", "#ac9fd6"], symbols: ["⌁", "·"], direction: 1, motion: "contract" },
        pairs: [["korku", "fear"], ["korkmak", "be afraid"], ["korkuyorum", "I’m scared"]],
        variants: ["afraid", "scared", "fears", "fearful"], nouns: "korku", verbs: "kork",
    },
    disappear: {
        style: { colors: ["#e6dfff", "#afa0cc"], symbols: ["✧", "·"], direction: 1, motion: "split" },
        pairs: [["kaybolmak", "disappear"]], variants: ["kayboldum", "kayboldun", "kayboldu", "disappeared", "disappearing"],
    },
    // Freedom and fate
    freedom: {
        style: { colors: ["#c8efff", "#f9d98e"], symbols: ["✧", "↑"], direction: -1, motion: "trace" },
        pairs: [["özgürlük", "freedom"], ["kanat", "wings"], ["kaçış", "escape"]],
        variants: ["wing", "escaped", "escaping"], nouns: "özgürlük özgürlüğ kanat kanad kaçış",
    },
    chains: {
        style: { colors: ["#d1edfb", "#f5d5a0"], symbols: ["◌", "◌"], direction: 1, motion: "split" },
        pairs: [["zincir", "chains"]], variants: ["chain"], nouns: "zincir",
    },
    fate: {
        style: { colors: ["#d8edff", "#ffdb93"], symbols: ["◔", "✦"], direction: -1, motion: "spin" },
        pairs: [["kader", "fate"], ["tesadüf", "coincidence"], ["yazgı", "destiny"], ["çark-ı felek", "wheel of fortune"]],
        variants: ["coincidences", "felek", "baht", "talih", "çarkıfelek", "kaderim", "kaderine bırak", "my fate", "fate brought us together"],
        nouns: "kader tesadüf yazgı felek feleğ baht talih",
    },
    luck: {
        style: { colors: ["#c4ffe1", "#f4df92"], symbols: ["☘", "✦"], direction: -1 },
        pairs: [["şans", "luck"]], variants: ["lucky"], nouns: "şans",
    },
    // Music
    chorus: {
        style: { colors: ["#ffd1f3", "#c6a1ff"], symbols: ["♪", "✦"], direction: -1 },
        pairs: [["nakarat", "chorus"], ["alkış", "applause"], ["şarkı söylemek", "sing"]],
        variants: ["choruses", "alkışla", "alkışladılar", "sings", "singing", "singin'", "sang", "sung"], nouns: "nakarat alkış",
    },
    bass: {
        style: { colors: ["#f9c8f4", "#b498ff"], symbols: ["◌", ""], direction: -1, motion: "beat" },
        pairs: [["bas", "bass"]],
    },
    vinyl: {
        style: { colors: ["#ffd2f5", "#b597ee"], symbols: ["◔", ""], direction: -1, motion: "spin" },
        pairs: [["plak", "vinyl"]], nouns: "plak plağ",
    },
    stage: {
        style: { colors: ["#ffd6f6", "#c3a1ff"], symbols: ["", ""], direction: -1, motion: "scan" },
        pairs: [["sahne", "stage"]], variants: ["on stage"], nouns: "sahne",
    },
    repeat: {
        style: { colors: ["#ffd5f8", "#c4a3ff"], symbols: ["↻", ""], direction: -1, motion: "spin" },
        pairs: [["tekrar et", "repeat"]], variants: ["tekrar ettim", "tekrar etti", "repeated"],
    },
    // Reactions
    shush: {
        style: { colors: ["#eae5ff", "#a6add2"], symbols: ["─", ""], direction: 1, motion: "fade" },
        pairs: [["şşş", "shh"]], variants: ["şş", "shhh"],
    },
    puzzled: {
        style: { colors: ["#ffedc6", "#c1a8fb"], symbols: ["?", "?"], direction: -1, motion: "split" },
        pairs: [["ha?", "huh?"]],
    },
    encouragement: {
        style: { colors: ["#fff0af", "#ffab98"], symbols: ["›", "›"], direction: -1, motion: "sweep" },
        pairs: [["hadi", "come on"]],
    },
    reaction: {
        style: { colors: ["#fff0b9", "#f2afe4"], symbols: ["!", "✦"], direction: -1 },
        pairs: [["eyvah", "uh-oh"], ["tüh", "oops"], ["yok artık", "get out of here"]],
        variants: ["what the hell", "how the hell", "hell no"],
    },
    weapon: {
        style: { colors: ["#e0edfc", "#9ba6c9"], symbols: ["╱", "◇"], direction: -1, motion: "trace" },
        pairs: [["silah", "weapon"]],
        variants: ["silâh", "gun", "guns", "weapons", "firearm", "firearms", "armed"],
        nouns: "silah silâh",
    },
    sublime: {
        style: { colors: ["#fff6d6", "#cdb5fa"], symbols: ["✧", "◌"], direction: -1, motion: "converge" },
        pairs: [["yüce", "sublime"], ["yücelik", "grandeur"]],
        variants: ["exalted", "lofty", "majestic", "almighty", "the almighty"],
        nouns: "yüce yücelik yüceliğ",
    },
    god: {
        style: { colors: ["#fff7db", "#d9bdff"], symbols: ["◌", "✦"], direction: -1, motion: "pulse" },
        pairs: [["tanrı", "god"]], nouns: "tanrı",
    },
    allah: {
        style: { colors: ["#fff6d8", "#e8c77a"], middle: "#ffe9b0", symbols: ["ﷲ", ""], direction: -1, motion: "calligraphy" },
        pairs: [], variants: ["allah", "allahım"],
    },
    invocation: {
        style: { colors: ["#fff7d3", "#acb9ff"], middle: "#ffe4a6", symbols: ["✦", ""], direction: -1, motion: "radiance" },
        pairs: [["tanrım", "my god"], ["aman tanrım", "oh my god"]],
    },
    eros: {
        style: { colors: ["#ffe0eb", "#ff95bb"], symbols: ["➶", "♡"], direction: -1, motion: "sweep" },
        pairs: [], variants: ["eros"],
    },
    thor: {
        style: { colors: ["#fff5c5", "#acaeff"], symbols: ["ϟ", "✴"], direction: 1, motion: "beat" },
        pairs: [], variants: ["thor"],
    },
    // Promises and trust
    promise: {
        style: { colors: ["#fff2c8", "#e6bd74"], symbols: ["⌒", "⌣"], direction: -1, motion: "knot" },
        pairs: [["söz ver", "promise me"], ["güven", "trust"], ["sadakat", "loyalty"], ["yemin", "oath"]],
        variants: ["söz verdim", "söz verdin", "söz verdik", "promise", "promised", "yemin ettim", "yemin etmek",
            "ahde vefa", "vefalı", "vefasız", "keep my word"],
        nouns: "güven sadakat yemin",
    },
    betrayal: {
        style: { colors: ["#f3dfbd", "#b99ace"], symbols: ["⌒", "⌣"], direction: 1, motion: "unravel" },
        pairs: [["ihanet", "betrayal"], ["tutulmamış söz", "broken promise"]],
        variants: ["ihanet etti", "ihanet etmek", "betrayed", "broken promises", "tutulmayan söz"], nouns: "ihanet",
    },
    // First dates and weddings
    firstDate: {
        style: { colors: ["#fff5eb", "#efb6d6"], symbols: ["✦", "◇"], direction: -1, motion: "split" },
        pairs: [["ilk buluşma", "first date"], ["birlikte yaşlan", "grow old together"]],
        variants: ["ilk buluşmamız", "ilk buluşmada", "birlikte yaşlanalım"],
    },
    ring: {
        style: { colors: ["#fff5e4", "#dec8f8"], symbols: ["◎", "✧"], direction: -1, motion: "spin" },
        pairs: [["yüzük", "ring"], ["nişan", "engagement"]],
        variants: ["rings", "wedding ring", "engagement ring"], nouns: "yüzük yüzüğ nişan",
    },
    wedding: {
        style: { colors: ["#fff7eb", "#e6bde0"], symbols: ["✧", "◈"], direction: -1, motion: "split" },
        pairs: [["düğün", "wedding"], ["gelin", "bride"]], variants: ["weddings", "brides"], nouns: "düğün gelin",
    },
    // Inner conflict
    jealousy: {
        style: { colors: ["#f3ffd5", "#96d99f"], symbols: ["✦", "◇"], direction: -1, motion: "glimmer" },
        pairs: [["kıskançlık", "jealousy"]], variants: ["jealous", "kıskandım", "kıskanıyorum", "kıskanç"], nouns: "kıskançlık kıskançlığ",
    },
    regret: {
        style: { colors: ["#f0e1ff", "#b9abd9"], symbols: ["‹", "·"], direction: -1, motion: "converge" },
        pairs: [["pişmanlık", "regret"], ["suçluluk", "guilt"], ["şüphe", "doubt"]],
        variants: ["pişmanım", "regrets", "guilty", "doubts", "şüpheliyim"],
        nouns: "pişmanlık pişmanlığ suçluluk suçluluğ şüphe",
    },
    pride: {
        style: { colors: ["#fff2cd", "#eec184"], symbols: ["↑", "✷"], direction: -1, motion: "trace" },
        pairs: [["gurur", "pride"]], variants: ["proud", "gururlu"], nouns: "gurur",
    },
    // Protection
    shelter: {
        style: { colors: ["#ebf9ff", "#8fbee9"], symbols: ["⌒", ""], direction: -1, motion: "contract" },
        pairs: [["güvende", "safe"], ["sığınak", "shelter"], ["koru beni", "protect me"],
            ["teselli", "comfort"], ["merhamet", "mercy"], ["kalkan", "shield"]],
        variants: ["güvendeyim", "güvendesin", "beni koru", "take shelter", "shields", "teselli et"],
        nouns: "sığınak sığınağ teselli merhamet kalkan",
    },
    // Tears
    tears: {
        style: { colors: ["#eaf6ff", "#a5bbdf"], symbols: ["♦", "·"], direction: 1, motion: "drop" },
        pairs: [["gözyaşı", "teardrop"], ["ağlamak", "cry"], ["içimi dökmek", "pour my heart out"],
            ["gözyaşlarını sil", "wipe your tears"]],
        variants: ["göz yaşı", "gözyaşları", "teardrops", "tears", "crying", "cried", "ağladım", "ağlıyorum", "içimi döktüm", "gözyaşı seli"],
        nouns: "gözyaşı gözyaş", verbs: "ağla",
    },
    wound: {
        style: { colors: ["#ffdee7", "#ec929c"], symbols: ["╱", "·"], direction: 1, motion: "trace" },
        pairs: [["yara", "wound"], ["yaralı", "wounded"], ["sızı", "ache"]],
        variants: ["yaralandım", "yaralanmak", "wounds", "aches", "aching", "iç acısı"], nouns: "yara sızı",
    },
    sorrow: {
        style: { colors: ["#eee5ff", "#a7a6c4"], symbols: ["·", "﹏"], direction: 1, motion: "drop" },
        pairs: [["dert", "troubles"], ["keder", "grief"], ["gam", "melancholy"], ["çile", "anguish"]],
        variants: ["mahzun", "hüzünlü", "melancholic", "grieving", "gamlı", "elem", "muzdarip", "mustarip"], nouns: "dert derd keder gam çile elem",
    },
    sigh: {
        style: { colors: ["#e7f2ff", "#b1c4e1"], symbols: ["―", ""], direction: -1, motion: "trace" },
        pairs: [["iç çekiş", "sigh"]], variants: ["iç çektim", "iç çekmek", "sighed"],
    },
    sob: {
        style: { colors: ["#e0eeff", "#a9b5e3"], symbols: ["◌", "·"], direction: 1, motion: "pulse" },
        pairs: [["hıçkırık", "sob"]], variants: ["sobbing", "sobbed"], nouns: "hıçkırık hıçkırığ",
    },
    // Fabric and scent
    fabric: {
        style: { colors: ["#f9e1ff", "#b996d0"], symbols: ["∿", "✧"], direction: -1, motion: "sweep" },
        pairs: [["kadife", "velvet"], ["ipek", "silk"], ["dantel", "lace"]], nouns: "kadife ipek ipeğ dantel",
    },
    perfume: {
        style: { colors: ["#f9e9ff", "#c3aedb"], symbols: ["∿", "·"], direction: -1, motion: "fade" },
        pairs: [["parfüm", "perfume"]], variants: ["perfumes", "fragrance"], nouns: "parfüm",
    },
    lipstick: {
        style: { colors: ["#ffd0df", "#ba668c"], symbols: ["―", ""], direction: -1, motion: "trace" },
        pairs: [["ruj", "lipstick"], ["topuklu ayakkabı", "high heels"]],
        variants: ["topuklu ayakkabılar", "high-heeled shoes"], nouns: "ruj",
    },
    lipGloss: {
        style: { colors: ["#fff0f9", "#ef8cbb"], middle: "#ffd5ee", symbols: ["", "✧"], direction: -1, motion: "gloss" },
        pairs: [["dudak parlatıcısı", "lip gloss"]],
        variants: ["dudak parlatıcısını", "dudak parlatıcım", "lipgloss", "glossy lips", "lip glosses"],
    },
    chill: {
        style: { colors: ["#f0fcff", "#8fc9ff"], middle: "#c4ecff", symbols: ["❄", "·"], direction: 1, motion: "frost" },
        pairs: [["üşümek", "feel cold"], ["üşüyorum", "I’m freezing"], ["titremek", "shiver"]],
        variants: ["üşü", "üşüdüm", "üşümüşüm", "üşüdün mü", "çok üşüdüm", "çok üşüyorum", "shivers", "shivering", "shivered", "chills", "so cold", "freeze", "freezing cold", "froze", "frozen"],
        verbs: "üşü titre",
    },
    // Horizons
    aurora: {
        style: { colors: ["#a6f7dc", "#b591ec"], middle: "#b9dfff", symbols: ["∿", "∿"], direction: -1, motion: "mirage" },
        pairs: [["kuzey ışıkları", "northern lights"]], variants: ["kuzey ışıklarını", "aurora borealis"],
    },
    desert: {
        style: { colors: ["#fff1ca", "#e4b172"], symbols: ["·", "⁝"], direction: 1, motion: "sweep" },
        pairs: [["çöl", "desert"], ["kum", "sand"], ["kum fırtınası", "sandstorm"]],
        variants: ["kum fırtınasında", "deserts", "sandstorms", "beyaban", "beyâban", "beyâbân"], nouns: "çöl kum beyaban beyâban beyâbân",
    },
    oasis: {
        style: { colors: ["#d2fff0", "#81c6e3"], symbols: ["◌", "∿"], direction: 1, motion: "drop" },
        pairs: [["vaha", "oasis"], ["şelale", "waterfall"]], variants: ["oases", "waterfalls"], nouns: "vaha şelale",
    },
    // Wings and fireflies
    butterfly: {
        style: { colors: ["#ffe2f1", "#be9ff2"], symbols: ["❧", "❧"], direction: -1, motion: "flutter" },
        pairs: [["kelebek", "butterfly"]], variants: ["butterflies"], nouns: "kelebek kelebeğ",
    },
    firefly: {
        style: { colors: ["#feffd2", "#e0df8c"], symbols: ["·", ""], direction: -1, motion: "glimmer" },
        pairs: [["ateş böceği", "firefly"]], variants: ["ateşböceği", "ateş böcekleri", "fireflies"],
    },
    bee: {
        style: { colors: ["#fff7c6", "#e8b85f"], symbols: ["·", "≋"], direction: -1, motion: "flutter" },
        pairs: [["arı", "bee"]], variants: ["bees", "honeybee"], nouns: "arı",
    },
    birds: {
        style: { colors: ["#f5f8ff", "#a7c3ed"], symbols: ["⌒", "⌒"], direction: -1, motion: "sweep" },
        pairs: [["serçe", "sparrow"], ["kırlangıç", "swallow"], ["güvercin", "dove"], ["atmaca", "sparrowhawk"], ["kuş", "bird"]],
        variants: ["sparrows", "swallows", "doves", "sparrowhawks", "birds", "birdie", "kuşlar"], nouns: "serçe kırlangıç kırlangıc güvercin atmaca kuş",
    },
    cat: {
        style: { colors: ["#ffe8cf", "#f6a8bc"], symbols: ["⌃", "⌃"], direction: -1, motion: "split" },
        pairs: [["kedi", "cat"]], variants: ["cats"], nouns: "kedi",
    },
    dog: {
        style: { colors: ["#fff0cc", "#dfa77c"], symbols: ["🐾", ""], direction: -1, motion: "steps" },
        pairs: [["köpek", "dog"]], variants: ["dogs"], nouns: "köpek köpeğ",
    },
    // Folklore and prophecy
    fairytale: {
        style: { colors: ["#f4ddff", "#b1cffd"], symbols: ["✧", "·"], direction: -1, motion: "glimmer" },
        pairs: [["masal", "fairy tale"], ["peri", "fairy"], ["efsane", "legend"]],
        variants: ["fairytales", "fairy tales", "fairies", "legends"], nouns: "masal peri efsane",
    },
    prophecy: {
        style: { colors: ["#eee0ff", "#bd98e5"], symbols: ["◔", "✦"], direction: -1, motion: "spin" },
        pairs: [["kehanet", "prophecy"], ["tılsımlı yüzük", "enchanted ring"]],
        variants: ["tılsımlı yüzüğüm", "prophecies"], nouns: "kehanet",
    },
    curse: {
        style: { colors: ["#f0dbfd", "#a593c2"], symbols: ["✕", "·"], direction: 1, motion: "unravel" },
        pairs: [["lanet", "curse"]], variants: ["lanetli", "cursed", "curses"], nouns: "lanet",
    },
    heaven: {
        style: { colors: ["#fff8dc", "#bfd2ff"], middle: "#fbe6b5", symbols: ["", "✧"], direction: -1, motion: "halo" },
        pairs: [["cennet", "heaven"], ["cennet bahçesi", "garden of eden"], ["gökyüzü gibi", "like heaven"]],
        variants: ["heavenly", "heavens", "in heaven", "paradise", "firdevs", "göksel"], nouns: "cennet firdevs",
    },
    hell: {
        style: { colors: ["#ffe4cb", "#f07269"], middle: "#ffb182", symbols: ["", ""], direction: 1, motion: "embers" },
        pairs: [["cehennem", "hell"], ["cehennemde yan", "burn in hell"]],
        variants: ["hellfire", "hellish", "living hell", "go to hell", "cehennem ateşi", "cehennem azabı"], nouns: "cehennem",
    },
    // Doors and thresholds
    doorway: {
        style: { colors: ["#fff0cf", "#a8bbeb"], symbols: ["", ""], direction: -1, motion: "hinge" },
        pairs: [["kapı", "door"], ["pencere", "window"], ["eşik", "threshold"]],
        variants: ["doors", "windows", "thresholds"], nouns: "kapı pencere eşik eşiğ",
    },
    lock: {
        style: { colors: ["#fff0c3", "#c8b5e4"], symbols: ["⚿", ""], direction: -1, motion: "spin" },
        pairs: [["anahtar", "key"], ["kilit", "lock"]], variants: ["keys", "locks", "locked"], nouns: "anahtar kilit kilid",
    },
    stairs: {
        style: { colors: ["#fff2d5", "#aaaff3"], symbols: ["·", "✦"], direction: -1, motion: "steps" },
        pairs: [["merdiven", "stairs"]], variants: ["stairway", "staircase"], nouns: "merdiven",
    },
    // Flavors
    cherry: {
        style: { colors: ["#ffe0e2", "#eb7e9d"], symbols: ["●", "●"], direction: -1, motion: "split" },
        pairs: [["kiraz", "cherry"]], variants: ["cherries"], nouns: "kiraz",
    },
    honey: {
        style: { colors: ["#fff4c5", "#eab760"], symbols: ["♦", ""], direction: 1, motion: "drop" },
        pairs: [["bal", "honey"]], nouns: "bal",
    },
    flavor: {
        style: { colors: ["#fff2c5", "#f3a479"], symbols: ["✦", "·"], direction: -1, motion: "trace" },
        pairs: [["acı biber", "chili pepper"], ["limon", "lemon"], ["tarçın", "cinnamon"], ["tat", "taste"]],
        variants: ["chilli pepper", "chili peppers", "lemons"], nouns: "limon tarçın",
    },
    coffee: {
        style: { colors: ["#fff0da", "#c99678"], symbols: ["∿", "·"], direction: -1, motion: "wave" },
        pairs: [["kahve", "coffee"], ["telve", "coffee grounds"]], nouns: "kahve telve",
    },
    // Motion and rest
    rest: {
        style: { colors: ["#e7fff0", "#a7d9ce"], symbols: ["●", ""], direction: -1, motion: "steady" },
        pairs: [["sakin", "calm"], ["bekle", "wait"], ["yavaş", "slow"]],
        variants: ["sakin ol", "bekleyin", "waiting", "slowly", "yavaşça"],
    },
    return: {
        style: { colors: ["#e3fff5", "#b7b2f0"], symbols: ["↶", "·"], direction: -1, motion: "orbit" },
        pairs: [["dönmek", "turn back"], ["geriye bak", "look back"], ["başa dön", "back to the start"]],
        variants: ["dön", "dönüyorum", "döndüm", "döndün", "dönerim", "turning back", "going back", "way back", "dönüş"], nouns: "dönüş", verbs: "dön",
    },
    running: {
        style: { colors: ["#e8fff1", "#78cfe0"], symbols: ["", ""], direction: -1, motion: "headlights" },
        pairs: [["koşmak", "go for a run"], ["kaçmak", "run away"], ["koş bana", "run to me"]],
        variants: ["running away", "ran away", "keep running", "kaçıp gitmek"], verbs: "koş kaç",
    },
    stay: {
        style: { colors: ["#ffeadd", "#c8a3dc"], symbols: ["⌒", "·"], direction: -1, motion: "converge" },
        pairs: [["kal benimle", "stay by my side"], ["burada kal", "stay here"], ["gitme", "don’t go"]],
        variants: ["kal", "kalmak", "kal yanımda", "gitme lütfen", "beni bırakma", "don’t leave me", "stay", "stays", "stayed", "staying", "stay awhile", "please stay"],
        verbs: "kal",
    },
    stop: {
        style: { colors: ["#ffe3bb", "#f18c94"], symbols: ["━", ""], direction: 1, motion: "interrupted" },
        pairs: [["dur", "stop"]], variants: ["durdum", "stopped"],
    },
    hurry: {
        style: { colors: ["#e5ffdc", "#90dfe9"], symbols: ["›", "›"], direction: -1, motion: "sweep" },
        pairs: [["acele et", "hurry up"], ["koş", "run"]],
        variants: ["acele edin", "hurry", "koşuyorum", "koştum", "running", "ran", "rush", "rushing", "rushed", "rushes"],
    },
    // Writing and letters
    ink: {
        style: { colors: ["#dedcff", "#a1a2de"], symbols: ["", ""], direction: 1, motion: "ink" },
        pairs: [["mürekkep", "ink"], ["kalem", "pen"], ["dolma kalem", "fountain pen"], ["yazmak", "write"]],
        variants: ["writes", "writing", "wrote", "written"], nouns: "mürekkep mürekkeb kalem",
    },
    letter: {
        style: { colors: ["#fff3db", "#cba6d2"], symbols: ["", ""], direction: -1, motion: "envelope" },
        pairs: [["mektup", "letter"]], variants: ["letters"], nouns: "mektup mektub",
    },
    read: {
        style: { colors: ["#fff1cf", "#a8c9ed"], symbols: ["≡", "·"], direction: -1, motion: "trace" },
        pairs: [["okumak", "read"]], variants: ["reading", "okudum", "okuyorum"],
    },
    paper: {
        style: { colors: ["#fff7e1", "#cdb7eb"], symbols: ["", ""], direction: -1, motion: "frame" },
        pairs: [["kâğıt", "paper"], ["şiir", "poetry"]],
        variants: ["kağıt", "poem", "poems"], nouns: "kâğıt kâğıd kağıt kağıd şiir",
    },
    signature: {
        style: { colors: ["#ffebd1", "#c8a0d3"], symbols: ["∿", "·"], direction: -1, motion: "trace" },
        pairs: [["imza", "signature"], ["nokta", "full stop"], ["her şeyi imzala", "sign everything"]],
        variants: ["signatures", "imzalamak", "hepsini imzala", "signed everything", "sign it all"], nouns: "imza nokta", verbs: "imzala",
    },
    // Time
    hourglass: {
        style: { colors: ["#fff2c8", "#d4ae7d"], symbols: ["·", "⁝"], direction: 1, motion: "drop" },
        pairs: [["kum saati", "hourglass"]], variants: ["kum saatinde", "hourglasses"],
    },
    calendar: {
        style: { colors: ["#fff0d2", "#b6b2e7"], symbols: ["▤", ""], direction: -1, motion: "hinge" },
        pairs: [["takvim", "calendar"], ["yarın", "tomorrow"]], variants: ["calendars"], nouns: "takvim",
    },
    lastTime: {
        style: { colors: ["#fff3c9", "#c4a8e6"], symbols: ["✦", ""], direction: -1, motion: "steady" },
        pairs: [["son kez", "one last time"], ["bir daha", "once more"], ["geç kaldım", "I’m late"]],
        variants: ["geç kaldın", "geç kalmak", "too late"],
    },
    now: {
        style: { colors: ["#fff4c0", "#ffa46e"], symbols: ["◷", "✦"], direction: -1, motion: "beat" },
        pairs: [["şimdi", "now"]],
    },
    // Body and sensation
    smoke: {
        style: { colors: ["#e6e2eb", "#a59fb9"], symbols: ["∿", "·"], direction: -1, motion: "wave" },
        pairs: [["sigara", "cigarette"], ["duman", "smoke"], ["kül", "ash"]],
        variants: ["cigarettes", "ashes", "smoky", "dumandan"], nouns: "sigara duman kül",
    },
    soul: {
        style: { colors: ["#e3faff", "#c1a2fc"], symbols: ["◌", "✧"], direction: -1, motion: "pulse" },
        pairs: [["ruh", "soul"]], variants: ["souls"], nouns: "ruh",
    },
    drunk: {
        style: { colors: ["#ffe1b9", "#cc9bf4"], symbols: ["◌", "✧"], direction: -1, motion: "mirage" },
        pairs: [["sarhoş", "drunk"]], nouns: "sarhoş sarhoşluk sarhoşluğ",
    },
    life: {
        style: { colors: ["#f0ffd3", "#78ddac"], middle: "#c5f4a1", symbols: ["", ""], direction: -1, motion: "sprout" },
        pairs: [["hayat", "life"], ["yaşam", "living"], ["ömür", "lifetime"], ["hayatım boyunca", "all my life"], ["hayatta", "alive"]],
        variants: ["hayatım", "hayatımda", "ömür boyu", "ömrüm", "ömrünün sonuna kadar", "a whole lifetime", "my life", "new life", "lives"],
        nouns: "hayat yaşam ömür ömr",
    },
    drug: {
        style: { colors: ["#eee0ff", "#a98be8"], symbols: ["◈", "·"], direction: 1, motion: "split" },
        pairs: [["uyuşturucu", "drug"]], variants: ["drugs"], nouns: "uyuşturucu",
    },
    hand: {
        style: { colors: ["#ffe0d2", "#f1a9d2"], symbols: ["⌒", "⌣"], direction: -1, motion: "converge" },
        pairs: [["eller", "hands"]], variants: ["hand", "ellerim", "ellerin"],
    },
    tongue: {
        style: { colors: ["#ffd1e2", "#f683ae"], symbols: ["∼", "·"], direction: -1, motion: "trace" },
        pairs: [["dilim", "tongue"]], variants: ["tongues"],
    },
    mouth: {
        style: { colors: ["#ffdfd8", "#e899b2"], symbols: ["◯", "·"], direction: -1, motion: "contract" },
        pairs: [["ağız", "mouth"]], variants: ["mouths"], nouns: "ağız ağz",
    },
    // Distance and discovery
    location: {
        style: { colors: ["#e2faff", "#a8b9ff"], symbols: ["?", "⌖"], direction: -1, motion: "pulse" },
        pairs: [["nerede", "where"]],
    },
    empty: {
        style: { colors: ["#e0e6f1", "#a0acc7"], symbols: ["◌", ""], direction: 1, motion: "fade" },
        pairs: [["bomboş", "empty"], ["boşluk", "void"]], variants: ["içim boş", "emptiness", "hollow"], nouns: "boşluk boşluğ",
    },
    distance: {
        style: { colors: ["#e8eeff", "#9ea8df"], symbols: ["·", "✦"], direction: -1, motion: "sweep" },
        pairs: [["uzak", "far"]], variants: ["far away"], nouns: "uzak uzağ",
    },
    mystery: {
        style: { colors: ["#e9dfff", "#9d87e5"], symbols: ["?", "◇"], direction: -1, motion: "orbit" },
        pairs: [["gizem", "mystery"]], variants: ["mysteries", "mysterious"], nouns: "gizem",
    },
    blind: {
        style: { colors: ["#f3efff", "#a8a1bf"], symbols: ["◒", "─"], direction: 1, motion: "fade" },
        pairs: [["kör", "blind"]],
    },
    knowledge: {
        style: { colors: ["#fff4ca", "#a8dfd2"], symbols: ["✦", "·"], direction: -1, motion: "glimmer" },
        pairs: [["bilmek", "know"], ["anlamak", "understand"]],
        variants: ["biliyorum", "biliyorsun", "knew", "understood", "understanding", "understands"], verbs: "anla",
    },
    discovery: {
        style: { colors: ["#d3fff0", "#92c8ff"], symbols: ["⌖", "✦"], direction: -1, motion: "converge" },
        pairs: [["bulmak", "find"]], variants: ["buldum", "bulurum", "found"],
    },
    mind: {
        style: { colors: ["#e4eaff", "#b9a0f6"], symbols: ["◌", "·"], direction: -1, motion: "orbit" },
        pairs: [["zihin", "mind"], ["düşünmek", "think"]], nouns: "zihin zihn",
        variants: ["thinking", "thinks", "thought", "thoughts", "overthinking", "düşünüyorum", "düşünüyorsun", "düşündüm", "düşündün"],
    },
    wanted: {
        style: { colors: ["#ffe4ce", "#f19c9b"], symbols: ["◇", "!"], direction: -1, motion: "converge" },
        pairs: [["istedim", "wanted"]],
    },
    issue: {
        style: { colors: ["#ffeed1", "#d9a1cb"], symbols: ["!", "·"], direction: 1, motion: "interrupted" },
        pairs: [["sorun", "issue"]], variants: ["issues"], nouns: "sorun",
    },
    fame: {
        style: { colors: ["#fff2b8", "#ffaee7"], symbols: ["✵", "✦"], direction: -1, motion: "glimmer" },
        pairs: [["şöhret", "fame"]], variants: ["famous"], nouns: "şöhret",
    },
    playingCards: {
        style: { colors: ["#ffe3eb", "#bda7ff"], symbols: ["♠", "♥"], direction: -1, motion: "split" },
        pairs: [["iskambil", "cards"]], variants: ["playing cards"],
    },
    sweater: {
        style: { colors: ["#fff0db", "#dea4bd"], symbols: ["⌁", "·"], direction: -1, motion: "knot" },
        pairs: [["kazak", "sweater"]], variants: ["sweather", "sweaters"],
    },
    // Family and people
    boy: {
        style: { colors: ["#dff2ff", "#a6acf4"], symbols: ["✧", "·"], direction: -1, motion: "glimmer" },
        pairs: [["oğlan", "boy"]], variants: ["boys", "guy", "guys", "that guy"], nouns: "oğlan",
    },
    woman: {
        style: { colors: ["#ffe4ed", "#dfaae9"], symbols: ["♀", "✧"], direction: -1, motion: "glimmer" },
        pairs: [["kadın", "woman"], ["hanımlar", "ladies"]], variants: ["women", "lady"], nouns: "kadın",
    },
    man: {
        style: { colors: ["#e1f2ff", "#a0b5ec"], symbols: ["♂", "✧"], direction: -1, motion: "glimmer" },
        pairs: [["adam", "man"]], variants: ["men"], nouns: "adam",
    },
    mother: {
        style: { colors: ["#ffe6d7", "#e8a1bf"], symbols: ["♡", "·"], direction: -1, motion: "pulse" },
        pairs: [["anne", "mama"], ["annem", "my mum"]],
        variants: ["mother", "mom", "mommy", "mums", "your mum", "his mum", "her mum", "our mum", "dear mum", "mum and dad"], nouns: "anne",
    },
    father: {
        style: { colors: ["#dff1ff", "#9fbce9"], symbols: ["◇", "·"], direction: -1, motion: "steady" },
        pairs: [["baba", "father"], ["babacığım", "daddy"]], variants: ["dad", "fathers"], nouns: "baba",
    },
    people: {
        style: { colors: ["#ecedff", "#b4a8f0"], symbols: ["◌", "◌"], direction: -1, motion: "split" },
        pairs: [["insanlar", "people"]],
    },
    share: {
        style: { colors: ["#deffee", "#a4c9fd"], symbols: ["◇", "◇"], direction: -1, motion: "split" },
        pairs: [["paylaş", "share"]], variants: ["sharing", "shared", "paylaşmak"],
    },
    // Action and conflict
    go: {
        style: { colors: ["#e5ffdc", "#90dfce"], symbols: ["›", "›"], direction: -1, motion: "sweep" },
        pairs: [["git", "go"], ["gitmek", "go away"]],
        variants: ["gidiş", "gidiyorum", "gidiyorsun", "gittim", "gittin", "gitti", "gideceğim", "going away", "went away"], nouns: "gidiş",
    },
    good: {
        style: { colors: ["#edffc9", "#a0e4b2"], symbols: ["✓", "✧"], direction: -1, motion: "glimmer" },
        pairs: [["iyi", "good"], ["iyiye", "for the better"], ["iyiye gitmek", "get better"]],
        variants: ["iyiye gidiyor", "changed for the better"],
    },
    bad: {
        style: { colors: ["#ffdcd7", "#e78fa8"], symbols: ["×", "·"], direction: 1, motion: "drop" },
        pairs: [["kötü", "bad"], ["kötüye", "for the worse"], ["kötüye gitmek", "get worse"]],
        variants: ["kötüye gidiyor", "changed for the worse"],
    },
    vampire: {
        style: { colors: ["#f9dbea", "#dc6e91"], symbols: ["◥", "◤"], direction: 1, motion: "split" },
        pairs: [["vampir", "vampire"]], variants: ["vampires", "dracula"], nouns: "vampir",
    },
    revenge: {
        style: { colors: ["#ffe2d5", "#ed858e"], symbols: ["↶", "✦"], direction: -1, motion: "spin" },
        pairs: [["intikam", "revenge"]], nouns: "intikam",
    },
    surrender: {
        style: { colors: ["#ffe7dc", "#ada7cf"], symbols: ["╲", "·"], direction: 1, motion: "fade" },
        pairs: [["pes etmek", "surrender"], ["teslim olmak", "give in"], ["nafile", "in vain"], ["boyun eğmek", "bow down"]],
        variants: ["pes ettim", "teslim oldum", "surrendered", "boşuna", "beyhude", "boyun eğdim", "boyun eğmem"], nouns: "teslimiyet",
    },
    caught: {
        style: { colors: ["#ffe7c7", "#d8a2de"], symbols: ["›", "‹"], direction: 1, motion: "contract" },
        pairs: [["yakalandım", "caught"]], variants: ["yakalandı", "yakaladım"],
    },
    trouble: {
        style: { colors: ["#ffe1c8", "#e68594"], symbols: ["!", "ϟ"], direction: 1, motion: "interrupted" },
        pairs: [["bela", "trouble"]], nouns: "bela",
    },
    arrow: {
        style: { colors: ["#fff0d4", "#e8ac85"], symbols: ["➶", "·"], direction: -1, motion: "sweep" },
        pairs: [["ok", "arrow"], ["oklar", "arrows"]], nouns: "ok",
    },
    pirate: {
        style: { colors: ["#fff2d9", "#91b4db"], middle: "#c6cade", symbols: ["", ""], direction: -1, motion: "sailFlag" },
        pairs: [["korsan", "pirate"], ["korsan gemisi", "pirate ship"], ["korsan bayrağı", "pirate flag"]],
        variants: ["pirates", "korsanlar", "deniz korsanı", "jolly roger"],
        nouns: "korsan", nounPhrases: [["korsan", "gemi bayrak bayrağ"]],
    },
    ugly: {
        style: { colors: ["#ebedd2", "#aaa68d"], symbols: ["×", "·"], direction: 1, motion: "split" },
        pairs: [["çirkin", "ugly"]], nouns: "çirkin çirkinlik çirkinliğ",
    },
    // Speech and replies
    speak: {
        style: { colors: ["#dcf9ff", "#a9abf6"], symbols: ["≋", "·"], direction: -1, motion: "wave" },
        pairs: [["konuş", "speak"], ["söyle", "tell"], ["bana söyle", "tell me"]],
        variants: ["speaking", "konuşmak", "konuşuyor", "konuşuyorum", "konuşuyorsun", "told", "telling", "tell the truth", "doğruyu söyle"],
        verbs: "söyle",
    },
    name: {
        style: { colors: ["#ffebd3", "#c3a9e5"], symbols: ["✎", "·"], direction: -1, motion: "trace" },
        pairs: [["isim", "name"]], variants: ["adım", "names"], nouns: "isim ism",
    },
    number: {
        style: { colors: ["#e4faff", "#9dbbf3"], symbols: ["#", "·"], direction: -1, motion: "steps" },
        pairs: [["sayı", "number"]], variants: ["numara", "numbers"], nouns: "sayı numara",
    },
    yes: {
        style: { colors: ["#e9ffd4", "#98e2b4"], symbols: ["✓", "✦"], direction: -1, motion: "beat" },
        pairs: [["evet", "yes"]], variants: ["yeah", "yeah yeah", "yeah, yeah"],
    },
    no: {
        style: { colors: ["#ffdedc", "#f787a1"], symbols: ["×", "━"], direction: 1, motion: "interrupted" },
        pairs: [["hayır", "no"]], variants: ["no, no", "no, no, no", "can't", "cannot", "can not", "couldn't", "won't"],
    },
    blah: {
        style: { colors: ["#e8e1fb", "#b3a5de"], symbols: ["…", "…"], direction: -1, motion: "steps" },
        pairs: [], variants: ["blah", "blah, blah", "blah, blah, blah"],
    },
    // Taste and texture
    cute: {
        style: { colors: ["#ffe3ef", "#f6a3d2"], symbols: ["♡", "✧"], direction: -1, motion: "flutter" },
        pairs: [["sevimli", "cute"]],
    },
    sweet: {
        style: { colors: ["#fff3c2", "#f2a2c3"], symbols: ["◆", "✧"], direction: -1, motion: "glimmer" },
        pairs: [["tatlı", "sweet"]], nouns: "tatlı",
    },
    lips: {
        style: { colors: ["#ffe0ea", "#f489b0"], symbols: ["♡", "·"], direction: -1, motion: "converge" },
        pairs: [["dudaklar", "lips"]], variants: ["dudak", "lip"], nouns: "dudak dudağ",
    },
    lick: {
        style: { colors: ["#ffdce9", "#ef96b7"], symbols: ["∿", "·"], direction: -1, motion: "trace" },
        pairs: [["yalamak", "lick"]], variants: ["licking", "licked"],
    },
    water: {
        style: { colors: ["#d1faff", "#8ac9ef"], symbols: ["∿", "≋"], direction: -1, motion: "wave" },
        pairs: [["su", "water"]], nouns: "su",
    },
    droplet: {
        style: { colors: ["#d9f7ff", "#82b3f2"], symbols: ["♦", "·"], direction: 1, motion: "drop" },
        pairs: [["damla", "drop"], ["damlalar", "droplets"]], variants: ["droplet"], nouns: "damla",
    },
    // Counting
    one: {
        style: { colors: ["#fff0c8", "#ffaf83"], symbols: ["1", ""], direction: -1, motion: "numeral" },
        pairs: [], variants: ["one"],
    },
    two: {
        style: { colors: ["#d9fff7", "#8bdcde"], symbols: ["2", ""], direction: -1, motion: "numeral" },
        pairs: [["iki", "two"]],
    },
    three: {
        style: { colors: ["#f0e1ff", "#c2a0ff"], symbols: ["3", ""], direction: -1, motion: "numeral" },
        pairs: [["üç", "three"]],
    },
    // World and places
    world: {
        style: { colors: ["#d9fbff", "#8fb6f2"], middle: "#a6e6c8", symbols: ["◍", "·"], direction: -1, motion: "orbit" },
        pairs: [["dünya", "world"]],
        variants: ["worlds", "the world", "whole world", "dünyalar", "tüm dünya", "bütün dünya", "koca dünya"], nouns: "dünya",
    },
    scenery: {
        style: { colors: ["#e7fbff", "#9cc4c9"], middle: "#c6dfb8", symbols: ["⌒", "·"], direction: -1, motion: "terrain" },
        pairs: [["manzara", "view"]],
        variants: ["landscape", "landscapes", "scenery", "the view", "manzaralar"], nouns: "manzara",
    },
    everything: {
        style: { colors: ["#fffbe0", "#ffc87a"], middle: "#ffe2a6", symbols: ["✷", "·"], direction: -1, motion: "radiance" },
        pairs: [["her şey", "everything"]],
        variants: ["everything's", "everythings", "everthing", "everthings", "everthing's", "her şeyim", "her şeyi", "her şeyimsin",
            "her şeyden", "her şeye", "herşey", "herşeyi", "herşeyim"],
    },
    colour: {
        style: { colors: ["#ffd5aa", "#9ab4ff"], middle: "#f5a9e1", symbols: ["●", "●"], direction: -1, motion: "glimmer" },
        pairs: [["renk", "colour"]],
        variants: ["color", "colors", "colours", "colorful", "colourful", "renkler", "renkli", "rengi", "rengim", "renkleri", "renksiz", "colorless"],
        nouns: "renk reng",
    },
    balance: {
        style: { colors: ["#eef3ff", "#b2bde6"], symbols: ["⚖", "="], direction: -1, motion: "converge" },
        pairs: [["denk", "match"], ["denge", "balance"]],
        variants: ["denk gelmek", "denk geldi", "denk gelmedi", "dengi", "dengim", "dengin", "dengesiz", "balanced", "even"],
        nouns: "denge",
    },
    cunning: {
        style: { colors: ["#ffe7c4", "#e49a5c"], symbols: ["◐", "·"], direction: 1, motion: "mirage" },
        pairs: [["kurnaz", "sly"], ["tilki", "fox"]],
        variants: ["kurnazlık", "kurnazsın", "kurnazım", "cunning", "sneaky", "foxy", "tilkiler"], nouns: "kurnaz tilki",
    },
    tightrope: {
        style: { colors: ["#fff1d6", "#c9a4f0"], middle: "#f6c9b0", symbols: ["─", "·"], direction: -1, motion: "steps" },
        pairs: [["cambaz", "acrobat"], ["ip cambazı", "tightrope walker"], ["ip", "rope"]],
        variants: ["cambazlar", "cambazım", "cambazsın", "ipte", "ip üstünde", "ipin ucu", "ipe", "tightrope", "ropes", "acrobats"],
        nouns: "cambaz",
    },
    restless: {
        style: { colors: ["#ffe5cf", "#e487a9"], middle: "#ffae8e", symbols: ["", ""], direction: -1, motion: "electric" },
        pairs: [["uslanmaz", "incorrigible"]],
        variants: ["uslanmam", "uslanmadın", "uslanmadım", "uslanmıyor", "uslanmıyorum", "uslanmayacak", "uslanmayacağım", "restless", "untamed"],
    },
    more: {
        style: { colors: ["#eefcff", "#9fc2ff"], symbols: ["+", "+"], direction: -1, motion: "pulse" },
        pairs: [["daha fazla", "more"]], variants: ["more and more", "much more", "some more", "daha da", "dahası"],
    },
    square: {
        style: { colors: ["#f2f4ff", "#aab3e8"], symbols: ["□", "■"], direction: -1, motion: "frame" },
        pairs: [["kare", "square"]], variants: ["squares", "kareler", "dörtgen", "back to square one"],
    },
    battery: {
        style: { colors: ["#e8ffd6", "#7fd88f"], middle: "#c6f0a0", symbols: ["▮", "▯"], direction: -1, motion: "bars" },
        pairs: [["pil", "battery"], ["şarj", "charge"]],
        variants: ["batteries", "batarya", "low battery", "şarjım", "şarjım bitti", "pilim bitti", "recharge", "recharged", "charged"],
        nouns: "pil batarya",
    },
    brick: {
        style: { colors: ["#ffe2d2", "#d27f63"], middle: "#eba487", symbols: ["▤", "▦"], direction: 1, motion: "steps" },
        pairs: [["tuğla", "brick"]], variants: ["bricks", "brick by brick", "tuğlalar", "tuğla tuğla"], nouns: "tuğla",
    },
    butter: {
        style: { colors: ["#fffbe0", "#f5d36e"], middle: "#ffe9a1", symbols: ["◆", "·"], direction: -1, motion: "gloss" },
        pairs: [["tereyağı", "butter"]], variants: ["buttery", "smooth like butter", "tereyağ", "yağ gibi", "butterfingers"],
    },
    blade: {
        style: { colors: ["#eef4ff", "#9aa8c7"], symbols: ["╱", "╲"], direction: 1, motion: "split" },
        pairs: [["bıçak", "knife"], ["maket bıçağı", "box cutter"], ["kesici", "cutter"]],
        variants: ["cutter", "cutters", "box cutter", "knives", "blade", "blades", "razor", "jilet"], nouns: "bıçak bıçağ",
    },
    viceVersa: {
        style: { colors: ["#e6f0ff", "#c3a6f2"], symbols: ["⇄", "⇆"], direction: -1, motion: "spin" },
        pairs: [["tam tersi", "vice versa"]], variants: ["vise versa", "viceversa", "ya da tam tersi", "or vice versa", "tersine"],
    },
    bubbles: {
        style: { colors: ["#eafdff", "#9fd6f5"], middle: "#d2c8ff", symbols: ["○", "◦"], direction: -1, motion: "submerge" },
        pairs: [["baloncuk", "bubble"], ["köpük", "foam"]],
        variants: ["bubbles", "bubbly", "baloncuklar", "sabun köpüğü", "köpükler"], nouns: "baloncuk köpük köpüğ",
    },
    // Letters burst apart and scatter, then come back together.
    explosion: {
        style: { colors: ["#fff3b8", "#ff6a4a"], middle: "#ffb066", symbols: ["✷", "✹"], direction: 1, motion: "explode" },
        pairs: [["patlama", "explosion"], ["patla", "explode"]],
        variants: ["patlak", "patlamak", "explodes", "exploded", "exploding", "explosions", "explosive", "blow up", "blew up", "boom", "kaboom"],
        verbs: "patla patlat",
    },
    ...expandedLyricThemes,
} as const satisfies Record<string, LyricThemeEntry>;
