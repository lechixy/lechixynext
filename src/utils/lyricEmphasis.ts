import type { LyricLine, LyricWord } from "./lyrics";
import { lyricThemes, type LyricThemeEntry, type LyricThemeStyle } from "./lyricThemes";

const themes = {
    love: { colors: ["#ffd1ed", "#ff7fbd"], symbols: ["♥", "♡"], direction: -1 },
    kiss: { colors: ["#ffc7e5", "#fb8ce6"], symbols: ["♡", "✧"], direction: -1 },
    bleed: { colors: ["#ffc3b0", "#ff657b"], symbols: ["♦", "·"], direction: 1 },
    pretty: { colors: ["#ffe8fb", "#bba4ff"], symbols: ["✦", "✧"], direction: -1 },
    night: { colors: ["#dce3ff", "#9aafff"], symbols: ["☾", "✦"], direction: -1 },
    forever: { colors: ["#bffcfa", "#a797ff"], symbols: ["∞", "✧"], direction: -1 },
    time: { colors: ["#fff0ba", "#ffa974"], symbols: ["◷", "⌛"], direction: -1 },
    goodbye: { colors: ["#d1e5ff", "#bc9cec"], symbols: ["❋", "·"], direction: 1 },
    death: { colors: ["#f0dfff", "#a9a9ef"], symbols: ["†", "◌"], direction: 1 },
    cops: { colors: ["#a9dcff", "#ffa0ac"], symbols: ["ϟ", "◇"], direction: -1 },
    surprise: { colors: ["#fff1a2", "#ffc483"], symbols: ["!", "✦"], direction: -1 },
    disgust: { colors: ["#e4ffc0", "#a8ee86"], symbols: ["∼", "×"], direction: -1 },
    lie: { colors: ["#f8d5ff", "#c0adff"], symbols: ["◇", "×"], direction: 1 },
    baby: { colors: ["#ffe2cb", "#ff9cb7"], symbols: ["♡", "✦"], direction: -1 },
    girl: { colors: ["#ffd5e8", "#e7a2fb"], symbols: ["❀", "✧"], direction: -1 },
    mine: { colors: ["#fff5c8", "#ecb8ff"], symbols: ["⚿", "✦"], direction: -1 },
    person: { colors: ["#d8efff", "#bfb7ff"], symbols: ["✧", "○"], direction: -1 },
    fire: { colors: ["#fff0a7", "#ff805c"], symbols: ["♨", "✷"], direction: -1 },
    morning: { colors: ["#fff3b8", "#ffbb86"], symbols: ["☀", "✦"], direction: -1 },
    forbidden: { colors: ["#ffcedf", "#e68ad2"], symbols: ["⊘", "✧"], direction: 1 },
    permitted: { colors: ["#e3ffdc", "#8cf0c1"], symbols: ["✓", "✧"], direction: -1 },
    home: { colors: ["#fff2cb", "#eeb6a5"], symbols: ["⌂", "✦"], direction: -1 },
    chaos: { colors: ["#ffe0fa", "#bda0ff"], symbols: ["※", "↝"], direction: 1 },
    alone: { colors: ["#dfe8ff", "#aabacb"], symbols: ["☾", "·"], direction: 1 },
    steam: { colors: ["#e5fffb", "#a6e1ef"], symbols: ["♨", "∿"], direction: -1 },
    harm: { colors: ["#ffd3c0", "#f49688"], symbols: ["⚠", "×"], direction: 1 },
    benefit: { colors: ["#ebffbe", "#88dfa8"], symbols: ["+", "✧"], direction: -1 },
    call: { colors: ["#dbffea", "#90d4ff"], symbols: ["☎", "◌"], direction: -1 },
    interval: { colors: ["#f5edff", "#bbc7f0"], symbols: ["Ⅱ", "·"], direction: -1 },
    message: { colors: ["#e1f5ff", "#9bbfff"], symbols: ["✉", "➶"], direction: -1 },
    friend: { colors: ["#fff2ce", "#ffb3bb"], symbols: ["✦", "✦"], direction: -1 },
    sleep: { colors: ["#e7ebff", "#a8a4ee"], symbols: ["☾", "⋆"], direction: -1 },
    reassurance: { colors: ["#dcfaef", "#abcae9"], symbols: ["♡", "◌"], direction: -1 },
    joy: { colors: ["#fff5b5", "#ffc67c"], symbols: ["✷", "✦"], direction: -1 },
    magic: { colors: ["#ede3ff", "#ba91ff"], symbols: ["✧", "⋆"], direction: -1 },
    impact: { colors: ["#ffe7ab", "#ff9264"], symbols: ["✷", "ϟ"], direction: 1 },
    sad: { colors: ["#dfe7fd", "#9ba9db"], symbols: ["♢", "·"], direction: 1 },
    absence: { colors: ["#e4d9ef", "#a09ab9"], symbols: ["♡", "·"], direction: 1 },
    snow: { colors: ["#f5fcff", "#a7d9fa"], symbols: ["❄", "⋆"], direction: 1 },
    rain: { colors: ["#d6eeff", "#8cb9ef"], symbols: ["♢", "⁝"], direction: 1 },
    winter: { colors: ["#ebfaff", "#a4b9f4"], symbols: ["❄", "✧"], direction: 1 },
    autumn: { colors: ["#fff0b4", "#eb9768"], symbols: ["❧", "◆"], direction: 1 },
    spring: { colors: ["#eaffcd", "#9ee3b8"], symbols: ["❀", "❧"], direction: -1 },
    summer: { colors: ["#fff8bf", "#ffad76"], symbols: ["☀", "✦"], direction: -1 },
    rose: { colors: ["#ffd1e6", "#f8799e"], symbols: ["❀", "❧"], direction: -1 },
    violet: { colors: ["#f1d9ff", "#ad91f5"], symbols: ["❀", "✧"], direction: -1 },
    daisy: { colors: ["#fffbee", "#ffd989"], symbols: ["❀", "✿"], direction: -1 },
    tulip: { colors: ["#ffe1be", "#ff93b5"], symbols: ["❀", "❧"], direction: -1 },
    blessing: { colors: ["#fff4ca", "#b9e8d4"], symbols: ["✦", "◌"], direction: -1 },
    eye: { colors: ["#d4fff2", "#9fcfff"], symbols: ["⊙", "✧"], direction: -1 },
    dream: { colors: ["#e6e1ff", "#a8b7fa"], symbols: ["☁", "✦"], direction: -1 },
    cold: { colors: ["#e2faff", "#88d8f6"], symbols: ["❄", "·"], direction: 1 },
    warm: { colors: ["#fff4bc", "#ffb58a"], symbols: ["☀", "∿"], direction: -1 },
    blond: { colors: ["#fff8cc", "#f3cd76"], symbols: ["✦", "✧"], direction: -1 },
    auburn: { colors: ["#ffe2bf", "#d8a485"], symbols: ["✧", "·"], direction: -1 },
    brunette: { colors: ["#f6d8d2", "#b99bce"], symbols: ["✦", "◌"], direction: -1 },
    hope: { colors: ["#ecffcb", "#92e6b6"], symbols: ["✧", "↑"], direction: -1 },
    gem: { colors: ["#e5fbff", "#b0a5ff"], symbols: ["◇", "✦"], direction: -1 },
    money: { colors: ["#fff6bf", "#f1bf61"], symbols: ["◉", "✦"], direction: -1 },
    card: { colors: ["#e3f5ff", "#aab1fa"], symbols: ["▤", "✦"], direction: -1 },
    embrace: { colors: ["#ffe0e5", "#f6a4c7"], symbols: ["♡", "◌"], direction: -1 },
    curiosity: { colors: ["#f3e3ff", "#a9bbff"], symbols: ["?", "?"], direction: -1 },
    heavy: { colors: ["#f2ddd9", "#b2a4c9"], symbols: ["◆", "↓"], direction: 1 },
    light: { colors: ["#e1fbff", "#a9e9e3"], symbols: ["∿", "✧"], direction: -1 },
    angel: { colors: ["#fff8e7", "#d8beff"], symbols: ["◌", "✦"], direction: -1 },
    rhythm: { colors: ["#ffc8f3", "#b6a1f9"], symbols: ["♪", "♩"], direction: -1 },
    dice: { colors: ["#fff7e7", "#cab1ff"], symbols: ["⚄", "◆"], direction: -1 },
    falling: { colors: ["#e0ddff", "#a69edc"], symbols: ["↓", "·"], direction: 1 },
    poison: { colors: ["#edffae", "#93d989"], symbols: ["⚗", "×"], direction: 1 },
    pink: { colors: ["#ffe2f4", "#ff82be"], symbols: ["●", "✦"], direction: -1 },
    blue: { colors: ["#def8ff", "#83b7ff"], symbols: ["●", "✦"], direction: -1 },
    red: { colors: ["#ffdbd3", "#ff777c"], symbols: ["●", "✦"], direction: -1 },
    green: { colors: ["#ecffcb", "#83e3a4"], symbols: ["●", "✦"], direction: -1 },
    yellow: { colors: ["#fffaca", "#ffd36b"], symbols: ["●", "✦"], direction: -1 },
    purple: { colors: ["#f5e0ff", "#c49bff"], symbols: ["●", "✦"], direction: -1 },
    orange: { colors: ["#ffedcc", "#ff9d69"], symbols: ["●", "✦"], direction: -1 },
    white: { colors: ["#fff", "#d9ebff"], symbols: ["○", "✦"], direction: -1 },
    black: { colors: ["#e5e0f2", "#a4a2c0"], symbols: ["●", "◌"], direction: 1 },
    gray: { colors: ["#eff2f7", "#b3bccb"], symbols: ["○", "·"], direction: 1 },
    brown: { colors: ["#ffebd6", "#cf9d83"], symbols: ["●", "·"], direction: -1 },
    danger: { colors: ["#ffe1ae", "#ff8f72"], symbols: ["⚠", "!"], direction: 1 },
    price: { colors: ["#efffd6", "#9ddbc2"], symbols: ["¤", "✦"], direction: -1 },
    hesitation: { colors: ["#e9e2ff", "#bbc1ef"], symbols: ["…", "?"], direction: -1 },
    thunder: { colors: ["#f8edbb", "#b3afff"], symbols: ["ϟ", "✴"], direction: 1 },
    flood: { colors: ["#d8fcff", "#87b9e8"], symbols: ["∿", "≋"], direction: 1 },
    speed: { colors: ["#e6ffe6", "#8ae8e8"], symbols: ["»", "↗"], direction: -1 },
    flash: { colors: ["#fff9df", "#facb91"], symbols: ["ϟ", "✦"], direction: -1 },
    hero: { colors: ["#fff5cd", "#efaf8a"], symbols: ["✦", "◇"], direction: -1 },
    stars: { colors: ["#f8ecff", "#9eb8ff"], symbols: ["✦", "⋆"], direction: -1 },
    zero: { colors: ["#eaf4ff", "#a8b9dc"], symbols: ["0", "◌"], direction: -1 },
    song: { colors: ["#e3f6ff", "#b4a1ff"], symbols: ["♪", "♫"], direction: -1 },
    dance: { colors: ["#ffe0f5", "#f896d5"], symbols: ["♬", "✦"], direction: -1 },
} as const;

type ClassicTheme = keyof typeof themes;
type AddedTheme = keyof typeof lyricThemes;
type Theme = ClassicTheme | AddedTheme;
type Emphasis = { start: number; end: number; theme: Theme };
type Cue = Emphasis & { startMs: number; endMs: number };
type Piece = { text: string; words?: LyricWord[]; emphasis?: Cue };

function positionWords(words?: LyricWord[]) {
    let offset = 0;
    return words?.map(word => {
        const start = offset;
        offset += word.text.length;
        return { word, start, end: offset };
    });
}

function sliceWords(words: ReturnType<typeof positionWords>, start: number, end: number) {
    return words?.filter(word => word.start < end && word.end > start).map(({ word, start: offset }) => ({
        ...word,
        text: word.text.slice(Math.max(0, start - offset), end - offset),
    }));
}

const aliases: Record<ClassicTheme, string> = {
    love: "i love you|love you|i'm in love|in love|love|loves|loved|loving|my love|sweetheart|darling|beloved|seni seviyorum|seni sevdim|seni severim|sana aşığım|aşk|aşkı|aşka|aşkla|aşkım|aşkıma|aşkımı|aşkımın|askim|aşığım|sevda|sevdalım|sevgi|sevgim|sevgili|sevgilim|sevgilime|sevgilimi|sevgilimin|yar|yâr|yârim|sevduğum|sevduğuma|sevdiceğim|sevdiçüğüm|kuzucuğum|yavrucuğum|canım|bir tanem|birtanem|kalp|kalbim|yürek|heart|hearts",
    kiss: "kiss|kisses|kissed|kissing|kiss me|öpmek|öp|öp beni|öpeyim|öptüm|öperim|öper|öpüş|öpüşmek|öpücük|öpücüğün|buse",
    bleed: "bleed|bleeds|bleeding|bled|blood|bloody|kan|kanım|kanamak|kanar|kanıyor|kanıyorum|kanadı|kanayan",
    pretty: "pretty|beautiful|beauty|gorgeous|perfection|perfect|flawless|güzel|güzelsin|güzellik|güzelim|çok güzel|mükemmel|mükemmellik|kusursuz|kusursuzluk",
    night: "night|nights|tonight|midnight|late night|gece|geceler|gecenin|gecede|bu gece|gece yarısı",
    forever: "forever|for ever|always|eternity|eternal|sonsuz|sonsuzluk|sonsuza dek|sonsuza kadar|ebedi|ebediyen|daima|her zaman",
    time: "time|times|clock|hour|hours|minute|minutes|second|seconds|zaman|zamanı|zamanım|saat|saatler|vakit|vakti|dakika|saniye",
    goodbye: "goodbye|goodbyes|good bye|bye|farewell|elveda|hoşça kal|hoşçakal|güle güle|veda|vedalaşmak",
    death: "died|die|dying|dead|death|öldü|öldüm|öldün|ölür|ölmek|ölüm|ölü|ölüyorum",
    cops: "cop|cops|police|polis|polisler|polislerim|polislerce",
    surprise: "ay|ayy|ayyy|hey|wow|whoa|no way|vay|vay be|vayy|oha|aman|yuh",
    disgust: "ew|eww|yuck|ugh|ıyy|ıy|iğrenç|iğreniyorum|tiksinti|tiksindim",
    lie: "lie|lies|lied|lying|liar|yalan|yalanlar|yalanın|yalancı|yalan söyle|yalan söyledin",
    baby: "baby|babe|babies|bebeğim|bebeğime|bebek",
    girl: "girl|girls|kız|kızım|kızlar",
    mine: "mine|benim|benimki|benimsin",
    person: "her|him|ona|onu|onun",
    fire: "fire|fires|flame|flames|blaze|inferno|wildfire|on fire|fever|burn|burned|burnt|yangın|ateş|alev|yanık|yanıyor|tutuştu",
    morning: "morning|mornings|good morning|dawn|sunrise|sun rise|sabah|sabahlar|günaydın|şafak|tan vakti|gün doğumu|güneş doğuyor",
    forbidden: "haram|forbidden|prohibited|unlawful|sinful|yasak|günah",
    permitted: "halal|helal|permitted|permissible|lawful|allowed|meşru|helal olsun",
    home: "home|homes|house|houses|at home|go home|ev|yuva|hane",
    chaos: "chaos|chaotic|a mess|messy|all mixed up|tangled|confused|karmakarışık|karmaşık|karışık|allak bullak|darmadağın",
    alone: "alone|lonely|loneliness|all alone|by myself|yalnız|yalnızlık|tek başına|tek başımayım|bir başıma",
    steam: "steam|vapor|vapour|mist|buhar|buğu|buharlaşmak",
    harm: "harm|harms|harmful|damage|damaged|hurt|hurts|loss|zarar|zararlı|hasar|ziyan|zarar ver",
    benefit: "benefit|benefits|helpful|useful|advantage|fayda|faydalı|yarar|yararlı|fayda sağla",
    call: "call|calls|calling|called|call me|ring me|phone me|ara|beni ara|telefon et",
    interval: "break|pause|interval|intermission|take a break|mola|bir ara|ara sıra|ara ver|ara vermek",
    message: "message|messages|messaged|text|texts|texted|text me|message me|send a message|send me a message|mesaj|mesaj at|mesaj gönder|mesaj yaz|yaz bana",
    friend: "friend|friends|friendship|best friend|mate|buddy|arkadaş|arkadaşlık|dost|dostum|dostluk|kanka",
    sleep: "sleep|sleeps|sleeping|sleepy|asleep|rest|nap|uyku|uykulu|uyumak|uyuyorum|uyudum|uyudu|uyuyor|uyuyacağım|uyumalıyım",
    reassurance: "korkma|korkmayın|korkmayasın|don't be afraid|do not fear|fear not|don't worry|no fear|no worries",
    joy: "sevinç|sevin|sevindim|neşe|mutluluk|joy|joyful|delight|happiness|gül bana",
    magic: "büyü|büyülü|sihir|tılsım|magic|magical|spell|enchantment",
    impact: "vur|vurdu|vurdun|vuruyor|vuruş|hit|hits|strike|struck",
    sad: "mutsuz|mutsuzluk|üzgün|üzüntü|hüzün|sad|unhappy|sorrow|heartbroken",
    absence: "sensiz|onsuz|bensiz|kimsesiz|without you|without him|without her|loveless|heartless|homeless",
    snow: "kar|kar yağıyor|kar tanesi|snow|snowing|snowflake|snowflakes",
    rain: "yağmur|sağanak|yağmur yağıyor|rain|raining|rainfall|raindrop|downpour",
    winter: "kış|winter|wintertime",
    autumn: "sonbahar|güz|autumn|fall season|this fall|in the fall",
    spring: "ilkbahar|bahar|spring|springtime|spring season",
    summer: "yaz|yaz mevsimi|summer|summertime",
    rose: "gül|güller|kırmızı gül|pembe gül|rose|roses|red rose|pink rose",
    violet: "menekşe|lavanta|mor gül|lavender|violet|violets|lilac|leylak|purple rose",
    daisy: "papatya|zambak|nergis|beyaz gül|sarı gül|daisy|daisies|lily|lilies|daffodil|white rose|yellow rose",
    tulip: "lale|lâle|karanfil|orkide|çiçek|çiçekler|tulip|tulips|carnation|orchid|flower|flowers|blossom",
    blessing: "mübarek|maşallah|mâşallah|mashallah|masha allah|godbless|god bless|god bless you|bless you|blessed|blessing|allah korusun",
    eye: "göz|gözler|gözüm|bak|bakış|bakmak|eye|eyes|look|looks|looking|look at me|gaze|glance",
    dream: "hayal|hayâl|düş|rüya|rüyâ|dream|dreams|dreaming|fantasy|daydream",
    cold: "soğuk|serin|buz|cold|chilly|icy|freezing",
    warm: "sıcak|ılık|sıcacık|hot|warm|warmth",
    blond: "sarışın|sarı saçlı|blond|blonde|fair haired",
    auburn: "kumral|açık kahverengi saçlı|auburn|light brown haired|light brown hair",
    brunette: "esmer|koyu saçlı|brunette|dark haired|dark hair",
    hope: "umut|ümit|umutlu|hope|hopeful|hopes|hoping",
    gem: "pırlanta|elmas|mücevher|mücevherat|diamond|diamonds|gem|gems|gemstone|jewelry|jewellery|jewel|jewels",
    money: "para|altın|kâr|nakit|money|cash|gold|golden|coins|profit",
    card: "kredi kartı|credit card|credit cards|bank card|debit card",
    embrace: "sarıl|sarılmak|sarıl bana|kucakla|kucaklamak|hug|hugs|hug me|embrace|hold me",
    curiosity: "merak|merak et|merak ediyorum|nasıl|curious|curiosity|i wonder|how come|how",
    heavy: "ağır|ağırdır|heavy|heavier|heaviest|weighty",
    light: "hafif|hafifçe|light|lightweight|light as a feather|light weight|lighter",
    angel: "angel|angels|angelic|guardian angel|melek|melekler|meleğim",
    rhythm: "beat|beats|the beat|rhythm|rhythms|ritim|ritim tut|tempo",
    dice: "zar|zarlar|zar at|dice|die roll|roll the dice",
    falling: "düşmek|düşüyorum|düşüyor|düştüm|düştü|fall|falling|fell|fall down",
    poison: "zehir|zehirli|zehirlemek|poison|poisoned|poisonous|toxic|venom",
    pink: "pembe|pink|rose pink",
    blue: "mavi|lacivert|blue|navy blue|sky blue",
    red: "kırmızı|al renk|red|scarlet|crimson",
    green: "yeşil|green",
    yellow: "sarı|yellow",
    purple: "mor|purple",
    orange: "turuncu|orange|amber",
    white: "beyaz|ak renk|white|ivory",
    black: "siyah|kara renk|black|jet black",
    gray: "gri|gray|grey",
    brown: "kahverengi|brown",
    danger: "tehlike|tehlikeli|risk|riskli|danger|dangerous|hazard|peril|risky",
    price: "pay|pays|paying|paid|pay the price|price|prices|cost|costs|fiyat|ücret|bedel|öde|ödemek|ödüyorum|ödedim|pahalı",
    hesitation: "hesitate|hesitates|hesitating|hesitated|hesitation|tereddüt|tereddüt et|tereddüt ediyor|çekinmek|kararsız",
    thunder: "thunder|thunderstorm|thundering|gök gürültüsü|gök gürlüyor|şimşek|yıldırım",
    flood: "flood|flooding|sel|su baskını|taşkın",
    speed: "fast|faster|fastest|quick|quickly|swift|hız|hızlı|hızla|çabuk",
    flash: "flash|flashes|flashing|flaş|flaş patladı|parlama|ışık parlaması",
    hero: "hero|heroes|heroine|kahraman|kahramanlar|kahramanlık",
    stars: "star|stars|starlight|yıldız|yıldızlar|yıldız ışığı",
    zero: "zero|sıfır",
    song: "song|songs|şarkı|şarkılar|tune|tunes|ezgi|melody|melodi",
    dance: "dance|dances|dancing|danced|dance with me|dans|dans et|dans ediyor|benimle dans et|oyna",
};

function normalize(word: string) {
    return word.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/ı/g, "i");
}

// Keep consonant marks and circumflex distinctions, including aşk/ask and kar/kâr.
function spelling(word: string) {
    return word.toLowerCase().replace(/i\u0307/g, "i").replace(/ı/g, "i").normalize("NFC");
}

function tokenize(text: string) {
    return Array.from(text.matchAll(/[\p{L}\p{M}]+/gu), match => ({
        word: normalize(match[0]),
        spelling: spelling(match[0]),
        start: match.index!,
        end: match.index! + match[0].length,
    }));
}

const keywords = new Map<string, { theme: Theme; question: boolean }>();
const themeStyles = new Map<Theme, LyricThemeStyle>(Object.entries(themes) as [ClassicTheme, LyricThemeStyle][]);
const addedThemes = Object.entries(lyricThemes) as [AddedTheme, LyricThemeEntry][];

function addKeyword(phrase: string, theme: Theme) {
    const key = tokenize(phrase).map(token => token.spelling).join(" ");
    keywords.set(key, { theme, question: phrase.endsWith("?") });
}

for (const [theme, phrases] of Object.entries(aliases) as [ClassicTheme, string][]) {
    for (const phrase of phrases.split("|")) addKeyword(phrase, theme);
}

for (const [theme, { style, pairs, variants }] of addedThemes) {
    themeStyles.set(theme, style);
    for (const pair of pairs) {
        for (const phrase of pair) addKeyword(phrase, theme);
    }
    for (const phrase of variants ?? []) addKeyword(phrase, theme);
}

const turkishNouns: [Theme, string][] = [
    ["fire", "yangın ateş alev"], ["morning", "sabah şafak"], ["forbidden", "haram yasak günah"],
    ["permitted", "helal"], ["home", "ev yuva"], ["chaos", "karmakarışık karmakarışığ karmaşık karmaşığ karışık karışığ"],
    ["alone", "yalnız yalnızlık yalnızlığ"], ["steam", "buhar buğu"],
    ["harm", "zarar hasar ziyan"], ["benefit", "fayda yarar"], ["message", "mesaj"], ["interval", "mola"],
    ["friend", "arkadaş arkadaşlık arkadaşlığ dost dostluk dostluğ kanka"], ["sleep", "uyku"],
    ["love", "aşk sevgili sevgi yar yâr kalp kalb yürek yüreğ sevduğum sevdiceğim sevdiçüğüm"],
    ["night", "gece"], ["time", "zaman saat vakit vakt dakika saniye"],
    ["kiss", "öpücük öpücüğ"], ["bleed", "kan"], ["lie", "yalan"], ["cops", "polis"], ["girl", "kız"],
    ["fire", "yanık yanığ"], ["joy", "sevinç sevinc neşe"], ["magic", "büyü sihir"], ["sad", "mutsuz hüzün üzüntü"],
    ["snow", "kar"], ["rain", "yağmur"], ["winter", "kış"], ["autumn", "sonbahar güz"],
    ["spring", "ilkbahar bahar"], ["summer", "yaz"], ["rose", "gül"],
    ["violet", "menekşe lavanta leylak"], ["daisy", "papatya zambak zambağ nergis"],
    ["tulip", "lale lâle karanfil orkide çiçek çiçeğ"], ["blessing", "mübarek mübareğ"],
    ["eye", "göz"], ["dream", "hayal hayâl düş rüya rüyâ"], ["cold", "soğuk soğuğ"],
    ["warm", "sıcak sıcağ"], ["blond", "sarışın"], ["auburn", "kumral"], ["brunette", "esmer"],
    ["hope", "umut umud ümit ümid"], ["gem", "pırlanta elmas mücevher"], ["money", "para altın kâr"],
    ["curiosity", "merak merağ"], ["heavy", "ağır"], ["light", "hafif"], ["angel", "melek meleğ"],
    ["rhythm", "ritim ritm tempo"], ["dice", "zar"], ["poison", "zehir"],
    ["pink", "pembe"], ["blue", "mavi lacivert"], ["red", "kırmızı"], ["green", "yeşil"],
    ["yellow", "sarı"], ["purple", "mor"], ["orange", "turuncu"], ["white", "beyaz"],
    ["black", "siyah"], ["gray", "gri"], ["brown", "kahverengi"],
    ["danger", "tehlike risk"], ["price", "fiyat ücret bedel"], ["hesitation", "tereddüt tereddüd"],
    ["thunder", "şimşek şimşeğ yıldırım"], ["flood", "sel taşkın"], ["speed", "hız"],
    ["flash", "flaş"], ["hero", "kahraman"], ["stars", "yıldız"], ["zero", "sıfır"],
    ["song", "şarkı ezgi melodi"], ["dance", "dans"],
];
for (const [theme, { nouns }] of addedThemes) {
    if (nouns) turkishNouns.push([theme, nouns]);
}
const nounStems = turkishNouns.flatMap(([theme, roots]) => roots.split(" ").map(root => ({
    root: spelling(root), theme,
}))).sort((a, b) => b.root.length - a.root.length);
const nounSuffix = /^(?=.+)(?:li|lu)?(?:lar|ler)?(?:imiz|umuz|iniz|unuz|leri|lari|im|um|in|un|si|su|i|u|m|n)?(?:ndan|nden|dan|den|tan|ten|nda|nde|da|de|ta|te|nin|nun|yin|yun|ni|nu|yi|yu|na|ne|ya|ye|a|e|i|u|le|la|yle|yla)?(?:ki)?(?:dir|dur|tir|tur|mis|mus|ymis|ymus|yim|yum|yiz|yuz|sin|sun|siniz|sunuz|y?[dt][iu](?:m|n|k|lar|ler)?|yken)?$/;
const deprivationSuffix = /^s(?:iz|uz)(?:l(?:ik|uk|ig|ug))?(.*)$/;
const callVerb = /^(?:arar(?:im|sin|iz|lar)?|aradi(?:m|n|k|niz|lar)?|aramis(?:im|sin|iz|lar)?|ariyor(?:um|sun|uz|lar)?|aray(?:acak(?:sin|lar)?|acag(?:im|iz)|alim|ayim|in)|arama(?:k|li(?:yim|sin)?|yin)?|aran(?:di|iyor|mis))$/;
const messageVerb = /^(?:at(?:mak|ti(?:m|n|k|niz|lar)?|mis(?:im|sin|iz|lar)?|iyor(?:um|sun|uz|lar)?|acak(?:sin|lar)?|acag(?:im|iz)|ar(?:im|sin|iz|lar)?|ayim|alim|in|ma(?:dim|yin)?)?|gonder(?:mek|di(?:m|n|k|ler)?|mis(?:im|sin|ler)?|iyor(?:um|sun|lar)?|ecek|ecegim|ir(?:im|sin)?|eyim|in)?|yaz(?:mak|di(?:m|n|k|lar)?|mis(?:im|sin|lar)?|iyor(?:um|sun|lar)?|acak|acagim|ar(?:im|sin)?|ayim|in)?)$/;
const sleepVerb = /^uyu(?:du(?:m|n|k|nuz|lar)?|mus(?:um|sun|uz|lar)?|yor(?:du(?:m|n|k|lar)?|um|sun|uz|lar)?|yacak(?:sin|lar)?|yacag(?:im|iz)|yayim|yalim|mak|maliy(?:im|iz))$/;

const actionEnding = /^(?:mak|du(?:m|n|k|lar)?|di(?:m|n|k|ler)?|mis(?:im|sin|lar)?|mus(?:um|sun|lar)?|iyor(?:um|sun|uz|lar)?|uyor(?:um|sun|uz|lar)?|acak(?:sin|lar)?|acag(?:im|iz)|ayim|alim)$/;

function turkishMatch(tokens: ReturnType<typeof tokenize>): Theme | undefined {
    const [{ word, spelling: original }, next] = tokens;
    if (tokens.length === 2 && word.startsWith("mesaj")
        && (word === "mesaj" || nounSuffix.test(word.slice(5))) && messageVerb.test(next.word)) return "message";
    if (tokens.length === 2 && word === "beni" && callVerb.test(next.word)) return "call";
    if (tokens.length === 2 && word === "kredi" && next.word.startsWith("kart") && nounSuffix.test(next.word.slice(4))) return "card";
    if (tokens.length !== 1) return;
    if (callVerb.test(word)) return "call";
    if (sleepVerb.test(word)) return "sleep";
    if (word.startsWith("saril") && actionEnding.test(word.slice(5))) return "embrace";
    if (word.startsWith("vur") && actionEnding.test(word.slice(3))) return "impact";
    if (original.startsWith("düş") && actionEnding.test(word.slice(3).replace(/^mek$/, "mak"))) return "falling";
    for (const { root, theme } of nounStems) {
        if (!original.startsWith(root)) continue;
        const ending = normalize(original.slice(root.length));
        const absent = ending.match(deprivationSuffix)?.[1];
        if (absent !== undefined && (!absent || nounSuffix.test(absent))) return "absence";
        if (nounSuffix.test(ending)) return theme;
    }
}

function matches(text: string) {
    const tokens = tokenize(text);
    const highlights: (Emphasis & { first: number; last: number })[] = [];
    for (let index = 0; index < tokens.length; index++) {
        for (let size = Math.min(4, tokens.length - index); size > 0; size--) {
            const last = index + size - 1;
            const phraseTokens = tokens.slice(index, index + size);
            const phrase = phraseTokens.map(token => token.spelling).join(" ");
            const keyword = keywords.get(phrase);
            const theme = keyword?.theme ?? turkishMatch(phraseTokens);
            if (!theme) continue;
            const start = tokens[index].start;
            let end = tokens[last].end;
            if (size > 1 && /[\r\n.!?…。！？\u2028\u2029]/.test(text.slice(start, end))) continue;
            if (keyword?.question) {
                const punctuation = /^[\t ]*[?？]/.exec(text.slice(end));
                if (!punctuation) continue;
                end += punctuation[0].length;
            }
            if (phrase === "her" && /^(gece(?:leri|nin)?|gun(?:u|ler)?|an|sey|kez|yer|saat|zaman|defa|sabah|aksam)$/.test(tokens[index + 1]?.word ?? "")) break;
            highlights.push({ start, end, theme, first: index, last });
            index = last;
            break;
        }
    }
    return { highlights, count: tokens.length };
}

export function getPlainLyricEmphasis(text: string) {
    return matches(text).highlights;
}

export function getLyricTheme(emphasis: Emphasis): LyricThemeStyle {
    return themeStyles.get(emphasis.theme)!;
}

export function splitLyricEffectWords(text: string, words?: LyricWord[]) {
    const positioned = positionWords(words);
    const parts: { text: string; words?: LyricWord[]; interactive: boolean }[] = [];
    const add = (start: number, end: number, interactive: boolean) => {
        if (start < end) parts.push({ text: text.slice(start, end), words: sliceWords(positioned, start, end), interactive });
    };
    let offset = 0;
    for (const word of text.matchAll(/[\p{L}\p{M}]+(?:['’‑-][\p{L}\p{M}]+)*/gu)) {
        const start = word.index!;
        const end = start + word[0].length;
        add(offset, start, false);
        add(start, end, true);
        offset = end;
    }
    add(offset, text.length, false);
    return parts;
}

function divideWordTime(word: LyricWord, offset: number) {
    const tokens = tokenize(word.text);
    const start = tokens[0]?.start ?? 0;
    const length = Math.max(1, (tokens.at(-1)?.end ?? word.text.length) - start);
    const fraction = Math.max(0, Math.min(1, (offset - start) / length));
    const duration = Number.isFinite(word.endMs) ? word.endMs - word.startMs : 500;
    return word.startMs + duration * fraction;
}

export function prepareLyricEmphasis(line: LyricLine): { cues: Cue[]; pieces: Piece[] } {
    const { highlights, count } = matches(line.text);
    if (!highlights.length) return { cues: [], pieces: [{ text: line.text, words: line.words }] };
    const timedWords = line.words?.map(word => word.text).join("") === line.text ? line.words : undefined;
    const words = positionWords(timedWords);
    const duration = Number.isFinite(line.endMs) ? line.endMs - line.startMs : Math.max(1600, count * 500);
    const cues = highlights.map(({ first, last, ...highlight }): Cue => {
        const overlaps = words?.filter(word => word.start < highlight.end && word.end > highlight.start);
        const firstWord = overlaps?.[0];
        const lastWord = overlaps?.at(-1);
        return {
            ...highlight,
            startMs: firstWord ? divideWordTime(firstWord.word, highlight.start - firstWord.start) : line.startMs + duration * first / count,
            endMs: lastWord ? divideWordTime(lastWord.word, highlight.end - lastWord.start) : line.startMs + duration * (last + 1) / count,
        };
    });

    const pieces: Piece[] = [];
    const addPiece = (start: number, end: number, emphasis?: Cue) => {
        if (start >= end) return;
        pieces.push({
            text: line.text.slice(start, end),
            words: sliceWords(words, start, end),
            emphasis,
        });
    };
    let cursor = 0;
    for (const cue of cues) {
        addPiece(cursor, cue.start);
        addPiece(cue.start, cue.end, cue);
        cursor = cue.end;
    }
    addPiece(cursor, line.text.length);
    return { cues, pieces };
}
