type SymbolMotion = "converge" | "split" | "interrupted" | "wave" | "pulse" | "beat" | "trace" | "contract" |
    "ripple" | "sweep" | "scan" | "orbit" | "spin" | "steady" | "frame" | "mirage" | "fade" |
    "knot" | "unravel" | "flutter" | "hinge" | "steps" | "drop" | "glimmer" | "ink";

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
};

export const lyricThemes = {
    // Longing
    longing: {
        style: { colors: ["#eee1ff", "#be9eff"], symbols: ["✦", "✧"], direction: -1, motion: "converge" },
        pairs: [["özledim", "I miss you"], ["hasret", "longing"], ["geri dön", "come back"],
            ["bekle beni", "wait for me"], ["aklımdasın", "on my mind"], ["kavuşmak", "reunite"]],
        variants: ["özlüyorum", "özlemişim", "özledin", "özlemişsin", "özledik", "özlemek", "özlem", "kavuştuk", "kavuşacağız", "geri döndün"],
        nouns: "hasret özlem",
    },
    // Separation
    breakup: {
        style: { colors: ["#ffd9e8", "#ca9ede"], symbols: ["◇", "◆"], direction: 1, motion: "split" },
        pairs: [["ayrılık", "breakup"], ["kırık kalp", "broken heart"], ["beni terk ettin", "you left me"],
            ["sil beni", "erase me"], ["vazgeçmek", "give up"]],
        variants: ["kırık kalbim", "vazgeçtim", "vazgeçtin", "gave up"],
        nouns: "ayrılık ayrılığ",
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
            ["ellerini tutmak", "hold your hand"], ["ruh eşim", "my soulmate"], ["ilk öpücük", "first kiss"]],
        variants: ["biriciğime", "yanımda kaldın", "ellerini tuttum", "elini tutmak", "ruh eşime", "ilk öpücüğüm", "ilk öpücüğümüz"],
    },
    // Breath and voice
    breath: {
        style: { colors: ["#e5f9ff", "#a2cff4"], symbols: ["∿", "·"], direction: -1, motion: "wave" },
        pairs: [["nefes", "breath"]], variants: ["breathing"], nouns: "nefes",
    },
    heartbeat: {
        style: { colors: ["#dcefff", "#9ebcf7"], symbols: ["◌", "·"], direction: -1, motion: "pulse" },
        pairs: [["nabız", "pulse"], ["kalp atışı", "heartbeat"]],
        variants: ["kalp atışım", "kalp atışları", "heartbeats"], nouns: "nabız nabz",
    },
    whisper: {
        style: { colors: ["#ecf8ff", "#afcbe9"], symbols: ["─", ""], direction: -1, motion: "trace" },
        pairs: [["fısıltı", "whisper"]], variants: ["fısıldadın", "fısıldamak", "whispers", "whispered"], nouns: "fısıltı",
    },
    scream: {
        style: { colors: ["#e9f6ff", "#91b9ff"], symbols: ["│", ""], direction: -1, motion: "trace" },
        pairs: [["çığlık", "scream"]], variants: ["screams", "screaming"], nouns: "çığlık çığlığ",
    },
    silence: {
        style: { colors: ["#e2edff", "#a4b2da"], symbols: ["○", ""], direction: 1, motion: "contract" },
        pairs: [["sessizlik", "silence"]], nouns: "sessizlik sessizliğ",
    },
    // Light and shadow
    shadow: {
        style: { colors: ["#e3e9fa", "#a5aecf"], symbols: ["◒", "·"], direction: 1, motion: "fade" },
        pairs: [["karanlık", "darkness"], ["gölge", "shadow"], ["silüet", "silhouette"]],
        variants: ["siluet", "shadows", "silhouettes"], nouns: "karanlık karanlığ gölge silüet siluet",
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
    // Weather and horizon
    mist: {
        style: { colors: ["#f8fbff", "#c3d7e4"], symbols: ["∿", "·"], direction: -1, motion: "fade" },
        pairs: [["sis", "fog"], ["çiy", "dew"]], nouns: "sis çiy",
    },
    wind: {
        style: { colors: ["#e6ffff", "#9cb6db"], symbols: ["≋", "·"], direction: -1, motion: "sweep" },
        pairs: [["rüzgâr", "wind"], ["fırtına", "storm"]],
        variants: ["rüzgar", "storms"], nouns: "rüzgâr rüzgar fırtına",
    },
    rainbow: {
        style: { colors: ["#ffd5aa", "#9ab4ff"], middle: "#a9f3ca", symbols: ["⌒", "✦"], direction: -1, motion: "wave" },
        pairs: [["gökkuşağı", "rainbow"]], variants: ["gök kuşağı", "rainbows"], nouns: "gökkuşağ",
    },
    sunset: {
        style: { colors: ["#ffbea0", "#b29aff"], symbols: ["◓", "─"], direction: 1, motion: "fade" },
        pairs: [["gün batımı", "sunset"]], variants: ["gün batımında", "gün batımını", "sunsets"],
    },
    // Sea
    sea: {
        style: { colors: ["#b9fff0", "#79c9eb"], symbols: ["∿", "◌"], direction: -1, motion: "wave" },
        pairs: [["dalga", "wave"], ["kıyı", "shore"], ["okyanus", "ocean"], ["gelgit", "tide"], ["su altında", "underwater"]],
        variants: ["waves", "shores", "oceans", "tides", "su altındaki"], nouns: "dalga kıyı okyanus gelgit",
    },
    lighthouse: {
        style: { colors: ["#ccfff2", "#89ddff"], symbols: ["", ""], direction: -1, motion: "scan" },
        pairs: [["deniz feneri", "lighthouse"]], variants: ["deniz fenerinde", "deniz fenerinin", "deniz fenerleri", "lighthouses"],
    },
    // Sky
    moonlight: {
        style: { colors: ["#f1edff", "#a1a5ef"], symbols: ["☾", "·"], direction: -1, motion: "fade" },
        pairs: [["tutulma", "eclipse"], ["dolunay", "full moon"], ["ay ışığı", "moonlight"]],
        variants: ["ay ışığında", "ay ışığının", "eclipses", "full moons"], nouns: "tutulma dolunay",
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
    // Memory
    memory: {
        style: { colors: ["#fff0d0", "#cfad7e"], symbols: ["·", "✧"], direction: 1, motion: "fade" },
        pairs: [["hatıra", "memory"], ["unutma", "don’t forget"], ["dün", "yesterday"], ["eskiden", "back then"], ["iz bıraktın", "you left a mark"]],
        variants: ["hatıralar", "memories", "unutmayın", "iz bıraktı"], nouns: "hatıra",
    },
    photograph: {
        style: { colors: ["#fff1d6", "#d5b586"], symbols: ["", ""], direction: -1, motion: "frame" },
        pairs: [["fotoğraf", "photograph"]], variants: ["photos", "photo", "photographs"], nouns: "fotoğraf",
    },
    // Dream and unease
    unease: {
        style: { colors: ["#eadcff", "#b2a1d6"], symbols: ["◌", "·"], direction: -1, motion: "fade" },
        pairs: [["kâbus", "nightmare"], ["hayalet", "ghost"]],
        variants: ["kabus", "nightmares", "ghosts"], nouns: "kâbus kabus hayalet",
    },
    mirage: {
        style: { colors: ["#e7e3ff", "#b396d7"], middle: "#dfb7e5", symbols: ["∿", "·"], direction: -1, motion: "mirage" },
        pairs: [["serap", "mirage"]], variants: ["mirages"], nouns: "serap serab",
    },
    echo: {
        style: { colors: ["#ece3ff", "#ad9be7"], symbols: ["", ""], direction: -1, motion: "ripple" },
        pairs: [["yankı", "echo"]], variants: ["echoes", "echoing", "yankılandı", "yankılanıyor"], nouns: "yankı",
    },
    secret: {
        style: { colors: ["#eadcff", "#b79fcf"], symbols: ["⚿", "·"], direction: 1, motion: "fade" },
        pairs: [["sır", "secret"]], variants: ["secrets"], nouns: "sır sırr",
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
        style: { colors: ["#d8edff", "#ffdb93"], symbols: ["✦", "·"], direction: -1 },
        pairs: [["kader", "fate"], ["tesadüf", "coincidence"]], variants: ["coincidences"], nouns: "kader tesadüf",
    },
    luck: {
        style: { colors: ["#c4ffe1", "#f4df92"], symbols: ["☘", "✦"], direction: -1 },
        pairs: [["şans", "luck"]], variants: ["lucky"], nouns: "şans",
    },
    // Music
    chorus: {
        style: { colors: ["#ffd1f3", "#c6a1ff"], symbols: ["♪", "✦"], direction: -1 },
        pairs: [["nakarat", "chorus"], ["alkış", "applause"]],
        variants: ["choruses", "alkışla", "alkışladılar"], nouns: "nakarat alkış",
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
    // Promises and trust
    promise: {
        style: { colors: ["#fff2c8", "#e6bd74"], symbols: ["⌒", "⌣"], direction: -1, motion: "knot" },
        pairs: [["söz ver", "promise me"], ["güven", "trust"], ["sadakat", "loyalty"], ["yemin", "oath"]],
        variants: ["söz verdim", "söz verdin", "söz verdik", "promise", "promised", "yemin ettim", "yemin etmek"],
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
        pairs: [["pişmanlık", "regret"], ["utanç", "shame"], ["suçluluk", "guilt"], ["şüphe", "doubt"]],
        variants: ["pişmanım", "regrets", "ashamed", "guilty", "doubts", "şüpheliyim"],
        nouns: "pişmanlık pişmanlığ utanç utanc suçluluk suçluluğ şüphe",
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
        variants: ["göz yaşı", "gözyaşları", "teardrops", "tears", "crying", "cried", "ağladım", "ağlıyorum", "içimi döktüm"],
        nouns: "gözyaşı gözyaş",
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
    // Horizons
    aurora: {
        style: { colors: ["#a6f7dc", "#b591ec"], middle: "#b9dfff", symbols: ["∿", "∿"], direction: -1, motion: "mirage" },
        pairs: [["kuzey ışıkları", "northern lights"]], variants: ["kuzey ışıklarını", "aurora borealis"],
    },
    desert: {
        style: { colors: ["#fff1ca", "#e4b172"], symbols: ["·", "⁝"], direction: 1, motion: "sweep" },
        pairs: [["çöl", "desert"], ["kum", "sand"], ["kum fırtınası", "sandstorm"]],
        variants: ["kum fırtınasında", "deserts", "sandstorms"], nouns: "çöl kum",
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
        pairs: [["serçe", "sparrow"], ["kırlangıç", "swallow"], ["güvercin", "dove"]],
        variants: ["sparrows", "swallows", "doves"], nouns: "serçe kırlangıç kırlangıc güvercin",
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
        pairs: [["acı biber", "chili pepper"], ["limon", "lemon"], ["tarçın", "cinnamon"]],
        variants: ["chilli pepper", "chili peppers", "lemons"], nouns: "limon tarçın",
    },
    coffee: {
        style: { colors: ["#fff0da", "#c99678"], symbols: ["∿", "·"], direction: -1, motion: "wave" },
        pairs: [["kahve", "coffee"]], nouns: "kahve",
    },
    // Motion and rest
    rest: {
        style: { colors: ["#e7fff0", "#a7d9ce"], symbols: ["●", ""], direction: -1, motion: "steady" },
        pairs: [["sakin", "calm"], ["bekle", "wait"], ["yavaş", "slow"]],
        variants: ["sakin ol", "bekleyin", "waiting", "slowly", "yavaşça"],
    },
    stop: {
        style: { colors: ["#ffe3bb", "#f18c94"], symbols: ["━", ""], direction: 1, motion: "interrupted" },
        pairs: [["dur", "stop"]], variants: ["durdum", "stopped"],
    },
    hurry: {
        style: { colors: ["#e5ffdc", "#90dfe9"], symbols: ["›", "›"], direction: -1, motion: "sweep" },
        pairs: [["acele et", "hurry up"], ["koş", "run"]],
        variants: ["acele edin", "hurry", "koşuyorum", "koştum", "running", "ran"],
    },
    // Writing and letters
    ink: {
        style: { colors: ["#dedcff", "#a1a2de"], symbols: ["", ""], direction: 1, motion: "ink" },
        pairs: [["mürekkep", "ink"]], nouns: "mürekkep mürekkeb",
    },
    letter: {
        style: { colors: ["#fff3db", "#cba6d2"], symbols: ["✉", ""], direction: -1, motion: "hinge" },
        pairs: [["mektup", "letter"]], variants: ["letters"], nouns: "mektup mektub",
    },
    paper: {
        style: { colors: ["#fff7e1", "#cdb7eb"], symbols: ["", ""], direction: -1, motion: "frame" },
        pairs: [["kâğıt", "paper"], ["şiir", "poetry"]],
        variants: ["kağıt", "poem", "poems"], nouns: "kâğıt kâğıd kağıt kağıd şiir",
    },
    signature: {
        style: { colors: ["#ffebd1", "#c8a0d3"], symbols: ["∿", "·"], direction: -1, motion: "trace" },
        pairs: [["imza", "signature"], ["nokta", "full stop"]], variants: ["signatures"], nouns: "imza nokta",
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
} as const satisfies Record<string, LyricThemeEntry>;
