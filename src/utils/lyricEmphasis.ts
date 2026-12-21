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
    death: { colors: ["#f0dfff", "#a9a9ef"], symbols: ["†", "◌"], direction: 1, motion: "fade" },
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
    heavy: { colors: ["#f4dfdb", "#ae9ac2"], symbols: ["", ""], direction: 1, motion: "gravity" },
    light: { colors: ["#e7fcff", "#9ce4e5"], symbols: ["❧", "·"], direction: -1, motion: "flutter" },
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
    thunder: { colors: ["#f8edbb", "#b3afff"], symbols: ["", ""], direction: 1, motion: "electric" },
    flood: { colors: ["#d8fcff", "#87b9e8"], symbols: ["∿", "≋"], direction: 1 },
    speed: { colors: ["#e6ffe6", "#8ae8e8"], symbols: ["»", "↗"], direction: -1 },
    flash: { colors: ["#fff9df", "#facb91"], symbols: ["ϟ", "✦"], direction: -1 },
    hero: { colors: ["#fff5cd", "#efaf8a"], symbols: ["✦", "◇"], direction: -1 },
    stars: { colors: ["#f8ecff", "#9eb8ff"], symbols: ["✦", "⋆"], direction: -1 },
    zero: { colors: ["#eaf4ff", "#a8b9dc"], symbols: ["0", ""], direction: -1, motion: "numeral" },
    song: { colors: ["#e3f6ff", "#b4a1ff"], symbols: ["♪", "♫"], direction: -1 },
    dance: { colors: ["#ffe0f5", "#f896d5"], symbols: ["♬", "✦"], direction: -1 },
} as const;

type ClassicTheme = keyof typeof themes;
type AddedTheme = keyof typeof lyricThemes;
type Theme = ClassicTheme | AddedTheme;
type Emphasis = { start: number; end: number; theme: Theme };
type Cue = Emphasis & { startMs: number; endMs: number; automatic: boolean; particles: boolean };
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
    return words?.filter(word => word.start < end && word.end > start).map(({ word, start: offset }) => {
        const from = Math.max(0, start - offset);
        const to = Math.min(word.text.length, end - offset);
        if (from === 0 && to === word.text.length) return word;
        return {
            text: word.text.slice(from, to),
            startMs: from === 0 ? word.startMs : divideWordTime(word, from),
            endMs: to === word.text.length ? word.endMs : divideWordTime(word, to),
        };
    });
}

const aliases: Record<ClassicTheme, string> = {
    love: "i love you|love you|i'm in love|in love|love|loves|loved|loving|my love|sweetheart|darling|beloved|seni seviyorum|seni sevdim|seni severim|seviyor|seviyorum|seviyorsun|sana aşığım|aşk|aşkı|aşka|aşkla|aşkım|aşkıma|aşkımı|aşkımın|askim|aşığım|sevda|sevdalım|sevgi|sevgim|sevgili|sevgilim|sevgilime|sevgilimi|sevgilimin|yar|yâr|yârim|sevduğum|sevduğuma|sevdiceğim|sevdiçüğüm|kuzucuğum|yavrucuğum|canım|bir tanem|birtanem|kalp|kalbim|yürek|heart|hearts",
    kiss: "kiss|kisses|kissed|kissing|kiss me|öpmek|öp|öp beni|öpeyim|öptüm|öperim|öper|öpüş|öpüşmek|öpücük|öpücüğün|buse",
    bleed: "bleed|bleeds|bleeding|bled|blood|bloody|kan|kanım|kanamak|kanar|kanıyor|kanıyorum|kanıyorsun|kanıyoruz|kanıyorsunuz|kanıyorlar|kanadı|kanayan",
    pretty: "pretty|beautiful|beatiful|beauty|gorgeous|perfection|perfect|flawless|güzel|güzelsin|güzellik|güzelim|çok güzel|hoş|mükemmel|mükemmellik|kusursuz|kusursuzluk",
    night: "night|nights|tonight|midnight|late night|gece|geceler|gecenin|gecede|bu gece|gece yarısı",
    forever: "forever|for ever|always|eternity|eternal|sonsuz|sonsuzluk|sonsuza dek|sonsuza kadar|ebedi|ebediyen|daima|her zaman",
    time: "time|times|clock|hour|hours|minute|minutes|second|seconds|zaman|zamanı|zamanım|saat|saatler|vakit|vakti|dakika|saniye",
    goodbye: "goodbye|goodbyes|good bye|bye|farewell|elveda|hoşça kal|hoşçakal|güle güle|veda|vedalaşmak",
    death: "died|die|dying|dead|death|öldü|öldüm|öldün|ölür|ölmek|ölüm|ölü|ölüyorum|öldürmek|öldürdüm|öldürdün|öldürdü|killed|geber|gebermek|geberdi",
    cops: "cop|cops|police|polis|polisler|polislerim|polislerce",
    surprise: "ay|ayy|ayyy|hey|wow|whoa|no way|vay|vay be|vayy|oha|aman|yuh",
    disgust: "ew|eww|yuck|ugh|ıyy|ıy|iğrenç|iğreniyorum|tiksinti|tiksindim|nasty|gross|pis",
    lie: "lie|lies|lied|lying|liar|yalan|yalanlar|yalanın|yalancı|yalan söyle|yalan söyledin",
    baby: "baby|babe|babies|bebeğim|bebeğime|bebek",
    girl: "girl|girls|kız|kızım|kızlar",
    mine: "mine|benim|benimki|benimsin",
    person: "you|me|he|she|her|him|ona|onu|onun",
    fire: "fire|fires|flame|flames|blaze|inferno|wildfire|on fire|fever|burn|burned|burnt|yangın|ateş|alev|yanık|yanmak|yanar|yanıyor|tutuştu",
    morning: "morning|mornings|good morning|dawn|sunrise|sun rise|sabah|sabahlar|günaydın|şafak|tan vakti|gün doğumu|güneş doğuyor",
    forbidden: "haram|forbidden|prohibited|unlawful|illegal|sinful|yasak|yasa dışı|yasadışı|günah",
    permitted: "halal|helal|permitted|permissible|lawful|allowed|meşru|helal olsun",
    home: "home|homes|house|houses|at home|go home|ev|yuva|hane",
    chaos: "chaos|chaotic|a mess|messy|all mixed up|tangled|confused|karmakarışık|karmaşık|karışık|allak bullak|darmadağın",
    alone: "alone|lonely|loneliness|all alone|by myself|yalnız|yalnızlık|tek başına|tek başımayım|bir başıma",
    steam: "steam|vapor|vapour|mist|buhar|buğu|buharlaşmak",
    harm: "harm|harms|harmful|damage|damaged|hurt|hurts|zarar|zararlı|hasar|ziyan|zarar ver",
    benefit: "benefit|benefits|helpful|useful|advantage|fayda|faydalı|yarar|yararlı|fayda sağla",
    call: "call|calls|calling|called|call me|ring me|phone|phone me|ara|beni ara|telefon et",
    interval: "break|pause|interval|intermission|take a break|mola|bir ara|ara sıra|ara ver|ara vermek",
    message: "message|messages|messaged|text|texts|texted|text me|message me|send a message|send me a message|mesaj|mesaj at|mesaj gönder|mesaj yaz|yaz bana",
    friend: "friend|friends|friendship|best friend|mate|buddy|arkadaş|arkadaşlık|dost|dostum|dostluk|kanka",
    sleep: "sleep|sleeps|sleeping|sleepy|asleep|rest|nap|uyku|uykulu|uyumak|uyuyorum|uyudum|uyudu|uyuyor|uyuyacağım|uyumalıyım",
    reassurance: "korkma|korkmayın|korkmayasın|don't be afraid|do not fear|fear not|don't worry|no fear|no worries",
    joy: "sevinç|sevin|sevindim|neşe|mutluluk|joy|joyful|delight|happiness|gül bana",
    magic: "büyü|büyülü|sihir|tılsım|magic|magical|spell|enchantment",
    impact: "vur|vurdu|vurdun|vuruyor|vuruş|hit|hits|strike|struck|kick|kicks|kicked|kicking|tekme|tekmeledi|tekmeledin|tekmeliyor",
    sad: "mutsuz|mutsuzluk|üzgün|üzüntü|hüzün|sad|unhappy|sorrow|heartbroken",
    absence: "sensiz|onsuz|bensiz|kimsesiz|without you|without him|without her|loveless|heartless|homeless",
    snow: "kar|kar yağıyor|kar tanesi|snow|snowing|snowflake|snowflakes",
    rain: "yağmur|sağanak|yağmur yağıyor|rain|raining|rainfall|raindrop|downpour",
    winter: "kış|winter|wintertime",
    autumn: "sonbahar|güz|hazan|hazân|autumn|fall season|this fall|in the fall",
    spring: "ilkbahar|bahar|spring|springtime|spring season",
    summer: "yaz|yaz mevsimi|summer|summertime",
    rose: "gül|güller|kırmızı gül|pembe gül|rose|roses|red rose|pink rose",
    violet: "menekşe|lavanta|mor gül|lavender|violet|violets|lilac|leylak|purple rose",
    daisy: "papatya|zambak|nergis|beyaz gül|sarı gül|daisy|daisies|lily|lilies|daffodil|white rose|yellow rose",
    tulip: "lale|lâle|karanfil|orkide|çiçek|çiçekler|tulip|tulips|carnation|orchid|flower|flowers|blossom",
    blessing: "mübarek|maşallah|mâşallah|mashallah|masha allah|godbless|god bless|god bless you|bless|bless you|blessed|blessing|allah korusun",
    eye: "göz|gözler|gözüm|bak|bakış|bakmak|eye|eyes|look|looks|looking|look at me|gaze|glance|see|seeing|seen|i see you|lay eyes on",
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
    curiosity: "merak|merak et|merak ediyorum|nasıl|curious|curiosity|wonder|wondering|i wonder|how come|how",
    heavy: "ağır|ağırdır|ağır yük|ağırlık|heavy|heavier|heaviest|weighty|heavy weight",
    light: "hafif|hafifçe|hafiflik|lightweight|light as a feather|light weight|lighter",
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
    thunder: "thunder|thunderstorm|thunderstorms|thundering|thunderbolt|thunderbolts|lightning|lightning bolt|lightning bolts|lightning strikes|gök gürültüsü|gök gürlüyor|gök gürledi|şimşek|şimşek çaktı|yıldırım|yıldırım düştü",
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
    return word.normalize("NFC").toLocaleLowerCase("tr");
}

function keywordSpelling(word: string) {
    return word.replace(/ı/g, "i");
}

const shortProgressiveEndings: Record<string, string> = {
    "": "", m: "um", n: "sun", z: "uz", sun: "sun", sunuz: "sunuz", lar: "lar",
};
const shortProgressive = /([ıiuü])yo(m|n|z|sun|sunuz|lar)?$/u;
const apostrophe = /^['’ʼ‘]$/u;
const closingApostrophe = /^['’ʼ‘](?![\p{L}\p{M}])/u;
const comma = /[,،，]/u;
const vowel = /[aeıioöuüâîû]/u;
const repeatedLetters = /(\p{L})\1+/gu;

/** English “-in'” with the g dropped, as in “dyin'”, “pretendin'”, “thinkin'”. */
const droppedG = /^\p{L}{2,}in$/u;

/** The word with its dropped g back (“dyin'” → “dying”), when an apostrophe follows it. */
function restoreDroppedG(word: string, after: string) {
    return droppedG.test(word) && closingApostrophe.test(after) ? `${word}g` : word;
}

function expandProgressive(word: string) {
    return word.replace(shortProgressive, (_, vowel, ending = "") => `${vowel}yor${shortProgressiveEndings[ending]}`);
}

function wordTokens(text: string) {
    const matches = Array.from(text.replace(/ʼ/g, "’").matchAll(/[\p{L}\p{M}]+/gu));
    const tokens = [];
    for (let index = 0; index < matches.length; index++) {
        const match = matches[index];
        let original = spelling(match[0]);
        const start = match.index!;
        let end = start + match[0].length;
        const next = matches[index + 1];
        if (next && next.index === end + 1 && apostrophe.test(text[end]) && /[ıiuü]yo$/u.test(original)) {
            const ending = spelling(next[0]);
            if (Object.hasOwn(shortProgressiveEndings, ending)) {
                original += ending;
                end = next.index + next[0].length;
                index++;
            }
        }
        const restored = restoreDroppedG(original, text.slice(end));
        const expanded = restored !== original ? restored : expandProgressive(original);
        tokens.push({
            word: normalize(expanded), spelling: original, expanded, start,
            end: expanded !== original && closingApostrophe.test(text.slice(end)) ? end + 1 : end,
        });
    }
    return tokens;
}

type Token = ReturnType<typeof wordTokens>[number];
type Keyword = { theme: Theme; question: boolean; allowComma: boolean; trailingApostrophe: boolean };

const keywords = new Map<string, Keyword>();
const stretchableKeywords = new Map<string, { words: string[]; keyword: Keyword }[]>();
let maxPhraseSize = 1;
const themeStyles = new Map<Theme, LyricThemeStyle>(Object.entries(themes) as [ClassicTheme, LyricThemeStyle][]);
const addedThemes = Object.entries(lyricThemes) as [AddedTheme, LyricThemeEntry][];
const colorOnlyThemes = new Set<Theme>(addedThemes.filter(([, entry]) => entry.particles === false).map(([theme]) => theme));

function runSignature(word: string) {
    return word.replace(repeatedLetters, "$1");
}

function addKeyword(phrase: string, theme: Theme) {
    const words = wordTokens(phrase).map(token => keywordSpelling(token.spelling));
    if (!words.length) return;
    keywords.set(words.join(" "), {
        theme, question: phrase.endsWith("?"), allowComma: comma.test(phrase), trailingApostrophe: /['’ʼ]$/u.test(phrase),
    });
    maxPhraseSize = Math.max(maxPhraseSize, words.length);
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

for (const [key, keyword] of keywords) {
    const words = key.split(" ");
    const signature = words.map(runSignature).join(" ");
    const entries = stretchableKeywords.get(signature) ?? [];
    entries.push({ words, keyword });
    stretchableKeywords.set(signature, entries);
}

const turkishNouns: [Theme, string][] = [
    ["fire", "yangın ateş alev"], ["morning", "sabah şafak"], ["forbidden", "haram yasak günah"],
    ["permitted", "helal"], ["home", "ev yuva"], ["chaos", "karmakarışık karmakarışığ karmaşık karmaşığ karışık karışığ"],
    ["alone", "yalnız yalnızlık yalnızlığ"], ["steam", "buhar buğu"],
    ["harm", "zarar hasar ziyan"], ["benefit", "fayda yarar"], ["message", "mesaj"], ["interval", "mola"],
    ["friend", "arkadaş arkadaşlık arkadaşlığ dost dostluk dostluğ kanka"], ["sleep", "uyku"],
    ["love", "aşk sevda sevgi yar kalp kalb yürek yüreğ sevduğum sevdiceğim sevdiçüğüm"],
    ["night", "gece"], ["time", "zaman saat vakit vakt dakika saniye"],
    ["kiss", "öpücük öpücüğ buse"], ["bleed", "kan"], ["lie", "yalan"], ["cops", "polis"], ["girl", "kız"],
    ["fire", "yanık yanığ"], ["joy", "sevinç sevinc neşe"], ["magic", "büyü sihir"], ["sad", "mutsuz hüzün üzüntü"],
    ["snow", "kar"], ["rain", "yağmur"], ["winter", "kış"], ["autumn", "sonbahar güz hazan hazân"],
    ["spring", "ilkbahar bahar"], ["summer", "yaz"], ["rose", "gül"],
    ["violet", "menekşe lavanta leylak"], ["daisy", "papatya zambak zambağ nergis"],
    ["tulip", "lale lâle karanfil orkide çiçek çiçeğ"], ["blessing", "mübarek mübareğ"],
    ["eye", "göz"], ["dream", "hayal hayâl düş rüya rüyâ"], ["cold", "soğuk soğuğ"],
    ["warm", "sıcak sıcağ"], ["blond", "sarışın"], ["auburn", "kumral"], ["brunette", "esmer"],
    ["hope", "umut umud ümit ümid"], ["gem", "pırlanta elmas mücevher"], ["money", "para altın kâr"],
    ["curiosity", "merak merağ"], ["heavy", "ağır ağırlık ağırlığ"], ["light", "hafif hafiflik hafifliğ"], ["angel", "melek meleğ"],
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
const nounStems = new Map<string, { root: string; theme: Theme }[]>();
for (const [theme, roots] of turkishNouns) {
    for (const root of roots.split(/\s+/)) {
        if (!root) continue;
        const initial = keywordSpelling(root[0]);
        const entries = nounStems.get(initial) ?? [];
        entries.push({ root, theme });
        nounStems.set(initial, entries);
    }
}
for (const entries of nounStems.values()) entries.sort((a, b) => b.root.length - a.root.length);

const legacyNounPhrases: [Theme, string, string][] = [
    ["breakup", "kırık", "kalp kalb"], ["healing", "yara", "iz"], ["closeness", "ilk", "öpücük öpücüğ"],
    ["closeness", "ruh", "eş"], ["heartbeat", "kalp", "atış"], ["sunset", "gün", "batım"],
    ["lighthouse", "deniz", "fener"], ["moonlight", "ay", "ışık ışığ"], ["candle", "mum", "ışık ışığ"],
    ["sunlight", "güneş", "ışık ışığ"], ["sunlight", "gün", "ışık ışığ"], ["lipGloss", "dudak", "parlatıcı"],
    ["heaven", "cennet", "bahçe"], ["hell", "cehennem", "ateş"],
    ["comet", "kuyruklu", "yıldız"], ["neon", "sokak", "lamba"], ["neon", "şehir", "ışık ışığ"],
    ["redLight", "kırmızı", "ışık ışığ"], ["tears", "göz", "yaş"], ["firefly", "ateş", "böcek böceğ"],
    ["aurora", "kuzey", "ışık ışığ"], ["hourglass", "kum", "saat"], ["card", "kredi", "kart"], ["thunder", "gök", "gürültü"],
];

const nounPhrases = new Map<string, { theme: Theme; stems: string[] }[]>();

function addNounPhrase(theme: Theme, prefix: string, stems: string) {
    const words = wordTokens(prefix).map(token => keywordSpelling(token.spelling));
    const key = words.join(" ");
    const entries = nounPhrases.get(key) ?? [];
    entries.push({ theme, stems: stems.split(/\s+/u).filter(Boolean) });
    nounPhrases.set(key, entries);
    maxPhraseSize = Math.max(maxPhraseSize, words.length + 1);
}

for (const [theme, prefix, stems] of legacyNounPhrases) addNounPhrase(theme, prefix, stems);
for (const [theme, entry] of addedThemes) {
    for (const [prefix, stems] of entry.nounPhrases ?? []) addNounPhrase(theme, prefix, stems);
}

const frontHarmony = new Set(["alkol", "haps", "hayal", "hayâl", "helal", "helâl", "kabr", "kalp", "kalb", "kristal", "saat", "vakt", "yar", "yâr"]);

function harmony(stem: string) {
    const last = /[aeıioöuüâîû](?=[^aeıioöuüâîû]*$)/u.exec(stem)?.[0] ?? "a";
    const front = /[eiöüî]/u.test(last) || frontHarmony.has(stem);
    const round = /[oöuüû]/u.test(last);
    return { low: front ? "e" : "a", high: front ? (round ? "ü" : "i") : (round ? "u" : "ı") };
}

function startsWithSpelling(word: string, prefix: string) {
    return keywordSpelling(word).startsWith(keywordSpelling(prefix));
}

function hasSuffix(ending: string, options: string[]) {
    return options.includes(ending) || options.some(option => keywordSpelling(option) === keywordSpelling(ending));
}

function matchesCopula(stem: string, tail: string) {
    if (!tail) return true;
    const { low, high } = harmony(stem);
    const glide = vowel.test(stem.at(-1)!) ? "y" : "";
    const dental = /[fstkçşhp]$/u.test(stem) ? "t" : "d";
    const past = `${glide}${dental}${high}`;
    const reported = `${glide}m${high}ş`;
    const conditional = `${glide}s${low}`;
    const afterLow = low === "e" ? "i" : "ı";
    return hasSuffix(tail, [
        `${glide}${high}m`, `s${high}n`, `${glide}${high}z`, `s${high}n${high}z`, `${dental}${high}r`, `${glide}ken`,
        ...["", "m", "n", "k", `n${high}z`, `l${low}r`].map(person => past + person),
        ...["", `${high}m`, `s${high}n`, `${high}z`, `s${high}n${high}z`, `l${low}r`].map(person => reported + person),
        ...["", "m", "n", "k", `n${afterLow}z`, `l${low}r`].map(person => conditional + person),
    ]);
}

function matchesNounCase(stem: string, tail: string, thirdPerson: boolean, allowRelative: boolean): boolean {
    if (matchesCopula(stem, tail)) return true;
    const { low, high } = harmony(stem);
    const vowelFinal = vowel.test(stem.at(-1)!);
    const glide = vowelFinal ? "y" : "";
    const linker = thirdPerson ? "n" : glide;
    const dental = /[fstkçşhp]$/u.test(stem) ? "t" : "d";
    const locative = `${thirdPerson ? "n" : ""}${dental}${low}`;
    const genitive = `${stem === "su" ? "y" : vowelFinal ? "n" : ""}${high}n`;
    const cases = [`${linker}${high}`, `${linker}${low}`, locative, `${locative}n`, genitive, `${glide}l${low}`, `${/^[fstkçşhp]$/u.test(stem.at(-1)!) ? "ç" : "c"}${low}`];
    for (const ending of cases) {
        if (!startsWithSpelling(tail, ending)) continue;
        const rest = tail.slice(ending.length);
        if (matchesCopula(stem + ending, rest)) return true;
        if (allowRelative && (ending === locative || ending === genitive) && rest.startsWith("ki")
            && matchesNounNumber(`${stem}${ending}ki`, rest.slice(2), false)) return true;
    }
    return false;
}

function matchesNounPossessive(stem: string, tail: string, allowRelative: boolean) {
    if (matchesNounCase(stem, tail, false, allowRelative)) return true;
    const { high } = harmony(stem);
    const vowelFinal = vowel.test(stem.at(-1)!);
    const prefix = stem === "su" ? `y${high}` : vowelFinal ? "" : high;
    const third = `${stem === "su" ? "y" : vowelFinal ? "s" : ""}${high}`;
    const possessives = [`${prefix}m`, `${prefix}n`, `${prefix}m${high}z`, `${prefix}n${high}z`, third];
    return possessives.some(ending => startsWithSpelling(tail, ending)
        && matchesNounCase(stem + ending, tail.slice(ending.length), ending === third, allowRelative));
}

function matchesNounNumber(stem: string, tail: string, allowRelative = true) {
    const plural = `l${harmony(stem).low}r`;
    return matchesNounPossessive(stem, tail, allowRelative)
        || (tail.startsWith(plural) && matchesNounPossessive(stem + plural, tail.slice(plural.length), allowRelative));
}

function nounMatch(word: string, root: string): "noun" | "absence" | undefined {
    if (word.length <= root.length || !startsWithSpelling(word, root)) return;
    const tail = word.slice(root.length);
    const { high } = harmony(root);
    const withSuffix = `l${high}`;
    if (matchesNounNumber(root, tail)
        || (startsWithSpelling(tail, withSuffix) && matchesNounNumber(root + withSuffix, tail.slice(withSuffix.length)))) return "noun";
    const without = `s${high}z`;
    if (!startsWithSpelling(tail, without)) return;
    const deprivation = tail.slice(without.length);
    if (matchesNounNumber(root + without, deprivation)) return "absence";
    for (const derivation of [`l${high}k`, `l${high}ğ`]) {
        if (startsWithSpelling(deprivation, derivation)
            && matchesNounNumber(root + without + derivation, deprivation.slice(derivation.length))) return "absence";
    }
}
const callVerb = /^(?:arar(?:im|sin|iz|lar)?|aradi(?:m|n|k|niz|lar)?|aramis(?:im|sin|iz|lar)?|ariyor(?:um|sun|uz|lar)?|aray(?:acak(?:sin|lar)?|acag(?:im|iz)|alim|ayim|in)|arama(?:k|li(?:yim|sin)?|yin)?|aran(?:di|iyor|mis))$/;
const messageVerb = /^(?:at(?:mak|ti(?:m|n|k|niz|lar)?|mis(?:im|sin|iz|lar)?|iyor(?:um|sun|uz|lar)?|acak(?:sin|lar)?|acag(?:im|iz)|ar(?:im|sin|iz|lar)?|ayim|alim|in|ma(?:dim|yin)?)?|gonder(?:mek|di(?:m|n|k|ler)?|mis(?:im|sin|ler)?|iyor(?:um|sun|lar)?|ecek|ecegim|ir(?:im|sin)?|eyim|in)?|yaz(?:mak|di(?:m|n|k|lar)?|mis(?:im|sin|lar)?|iyor(?:um|sun|lar)?|acak|acagim|ar(?:im|sin)?|ayim|in)?)$/;
const sleepVerb = /^uyu(?:du(?:m|n|k|nuz|lar)?|mus(?:um|sun|uz|lar)?|yor(?:du(?:m|n|k|lar)?|um|sun|uz|lar)?|yacak(?:sin|lar)?|yacag(?:im|iz)|yayim|yalim|mak|maliy(?:im|iz))$/;

const actionEnding = /^(?:mak|du(?:m|n|k|lar)?|di(?:m|n|k|ler)?|mis(?:im|sin|lar)?|mus(?:um|sun|lar)?|iyor(?:um|sun|uz|lar)?|uyor(?:um|sun|uz|lar)?|acak(?:sin|lar)?|acag(?:im|iz)|ayim|alim)$/;

const narrowAorist = new Set(["al", "bil", "bul", "dur", "gel", "gör", "kal", "ol", "öl", "san", "var", "ver", "vur"]);

function verbForms(root: string) {
    const forms = new Set<string>();
    const nominals = new Set<string>();
    const add = (stem: string, endings: string[]) => {
        for (const ending of endings) forms.add(keywordSpelling(stem + ending));
    };
    const agreement = (stem: string, past: boolean) => {
        const { low, high } = harmony(stem);
        const glide = vowel.test(stem.at(-1)!) ? "y" : "";
        return past
            ? ["", "m", "n", "k", `n${high}z`, `l${low}r`]
            : ["", `${glide}${high}m`, `s${high}n`, `${glide}${high}z`, `s${high}n${high}z`, `l${low}r`];
    };
    const addFinite = (stem: string) => {
        const { low, high } = harmony(stem);
        const glide = vowel.test(stem.at(-1)!) ? "y" : "";
        add(stem, agreement(stem, false));
        add(stem, [`${glide}ken`]);
        for (const [ending, past] of [[`d${high}`, true], [`s${low}`, true], [`m${high}ş`, false]] as const) {
            const compound = stem + glide + ending;
            add(compound, agreement(compound, past));
        }
    };
    const rootVowelFinal = vowel.test(root.at(-1)!);
    const rootGlide = rootVowelFinal ? "y" : "";
    const rootHarmony = harmony(root);
    for (const stem of [root, `${root}m${rootHarmony.low}`, `${root}${rootGlide}${rootHarmony.low}m${rootHarmony.low}`]) {
        const { low, high } = harmony(stem);
        const vowelFinal = vowel.test(stem.at(-1)!);
        const glide = vowelFinal ? "y" : "";
        const dental = /[fstkçşhp]$/u.test(stem) ? "t" : "d";
        const vowelStem = stem === "kaybet" ? "kaybed" : stem;
        const progressiveStem = /[ae]$/u.test(stem) ? stem.slice(0, -1) + harmony(stem.slice(0, -1)).high
            : vowelFinal ? stem : vowelStem + high;
        const future = `${vowelStem}${glide}${low}c${low}`;
        const futurePersonVowel = harmony(future).high;
        const past = `${stem}${dental}${high}`;
        const reported = `${stem}m${high}ş`;
        const reportedPast = `${reported}t${high}`;
        for (const nominal of [`m${low}`, `m${low}k`]) nominals.add(stem + nominal);
        nominals.add(`${vowelStem}${glide}${high}ş`);
        nominals.add(`${vowelStem}${glide}${low}n`);
        for (const ending of ["k", "ğ"]) {
            nominals.add(past + ending);
            nominals.add(future + ending);
        }

        add(stem, ["", `m${low}k`, `s${high}n`, `s${high}nl${low}r`]);
        add(vowelStem, [`${glide}${high}n`, `${glide}${high}n${high}z`, `${glide}${low}n`,
            `${glide}${high}p`, `${glide}${low}r${low}k`, `${glide}${high}nc${low}`]);
        add(past, agreement(past, true));
        add(reported, agreement(reported, false));
        add(reportedPast, agreement(reportedPast, true));
        add(`${stem}s${low}`, agreement(`${stem}s${low}`, true));
        add(`${vowelStem}${glide}${low}`, [`y${futurePersonVowel}m`, `l${futurePersonVowel}m`]);
        addFinite(`${progressiveStem}yor`);
        addFinite(`${stem}m${low}l${low === "e" ? "i" : "ı"}`);
        add(`${future}k`, ["", `s${futurePersonVowel}n`, `s${futurePersonVowel}n${futurePersonVowel}z`, `l${low}r`, "ken", `m${futurePersonVowel}ş`]);
        add(`${future}ğ`, [`${futurePersonVowel}m`, `${futurePersonVowel}z`]);
        const futurePast = `${future}kt${futurePersonVowel}`;
        add(futurePast, agreement(futurePast, true));
        if (stem === root) {
            const wideAorist = !narrowAorist.has(root) && (root.match(/[aeıioöuüâîû]/gu)?.length ?? 0) === 1;
            addFinite(`${vowelStem}${vowelFinal ? "" : wideAorist ? low : high}r`);
        } else {
            const afterLow = low === "e" ? "i" : "ı";
            add(stem, ["m", `y${afterLow}z`, "z", `zs${afterLow}n`, `zs${afterLow}n${afterLow}z`, `zl${low}r`, "zken", "dan", "den"]);
        }
    }
    return { forms, nominals };
}

const verbKeywords = new Map<string, Theme>();
const verbNominals = new Map<string, Theme>();
const ambiguousVerbForms = new Set(["kaç", "yan", "yanin"]);
let maxVerbNominalLength = 0;
const turkishVerbs: [Theme, string][] = [
    ["love", "sev"], ["kiss", "öp öpüş"], ["fire", "yan yak tutuş"], ["death", "öl öldür geber"],
    ["embrace", "sarıl kucakla"], ["impact", "vur vurul"], ["falling", "düş"], ["sleep", "uyu"],
    ["listen", "dinle"], ["forget", "unut"], ["disappear", "kaybol"], ["speak", "konuş"],
    ["heavy", "ağırlaş"], ["light", "hafifle"],
];
for (const [theme, { verbs }] of addedThemes) {
    if (verbs) turkishVerbs.push([theme, verbs]);
}
for (const [theme, roots] of turkishVerbs) {
    for (const root of roots.split(/\s+/)) {
        if (!root) continue;
        const { forms, nominals } = verbForms(root);
        for (const form of forms) {
            if (!ambiguousVerbForms.has(form)) verbKeywords.set(form, theme);
        }
        for (const nominal of nominals) {
            verbNominals.set(nominal, theme);
            maxVerbNominalLength = Math.max(maxVerbNominalLength, nominal.length);
        }
    }
}

function turkishMatch(words: string[]): Theme | undefined {
    const [original, next] = words;
    const word = normalize(original);
    const nextWord = next && normalize(next);
    if (words.length === 2 && (word === "mesaj" || nounMatch(original, "mesaj")) && messageVerb.test(nextWord)) return "message";
    if (words.length === 2 && word === "beni" && callVerb.test(nextWord)) return "call";
    if (words.length > 1) {
        const prefix = words.slice(0, -1).map(keywordSpelling).join(" ");
        const last = words.at(-1)!;
        for (const { theme, stems } of nounPhrases.get(prefix) ?? []) {
            if (stems.some(stem => nounMatch(last, stem) === "noun")) return theme;
        }
        return;
    }
    const verb = verbKeywords.get(keywordSpelling(original));
    if (verb) return verb;
    if (callVerb.test(word)) return "call";
    if (sleepVerb.test(word)) return "sleep";
    if (word.startsWith("saril") && actionEnding.test(word.slice(5))) return "embrace";
    if (original.startsWith("vur") && actionEnding.test(word.replace(/^vur(?:ul)?/, ""))) return "impact";
    if (original.startsWith("düş") && actionEnding.test(word.slice(3).replace(/^mek$/, "mak"))) return "falling";
    for (const { root, theme } of nounStems.get(keywordSpelling(original[0])) ?? []) {
        const match = nounMatch(original, root);
        if (match) return match === "absence" ? "absence" : theme;
    }
    // Verb-derived nominals still use the same ordered possessive and case endings.
    for (let length = Math.min(original.length - 1, maxVerbNominalLength); length >= 3; length--) {
        const stem = original.slice(0, length);
        const theme = verbNominals.get(stem);
        if (theme && matchesNounNumber(stem, original.slice(length))) return theme;
    }
}

function sungSpellings(word: string, atLineEnd: boolean) {
    const stretched = Array.from(word.matchAll(repeatedLetters)).filter(([run]) => run.length > 2 || (atLineEnd && vowel.test(run[0])));
    if (!stretched.length) return [];
    // Keep a possible lexical double, as in “saaatler” → “saatler”.
    const shorten = (doubled?: RegExpMatchArray) => {
        let result = "";
        let offset = 0;
        for (const run of stretched) {
            result += word.slice(offset, run.index) + run[0].slice(0, run === doubled ? 2 : 1);
            offset = run.index! + run[0].length;
        }
        return result + word.slice(offset);
    };
    return [...stretched.filter(run => run[0].length > 2).slice(0, 3).map(shorten), shorten()];
}

function canStretch(spelling: string, canonical: string, atLineEnd: boolean) {
    const runs = Array.from(spelling.matchAll(/(.)\1*/gu), match => match[0]);
    const letters = Array.from(canonical.matchAll(/(.)\1*/gu), match => match[0]);
    return runs.length === letters.length && runs.every((run, index) => {
        const expected = letters[index];
        return run === expected || (run.startsWith(expected) && (run.length > 2 || (atLineEnd && vowel.test(run[0]))));
    });
}

const lineBreak = /[\r\n\u2028\u2029]/u;
const phraseJoin = /^[\p{Zs}\t'’ʼ‘\-‐‑]+$/u;
const commaJoin = /^[\p{Zs}\t,،，]+$/u;
const graveAdjectiveNoun = /^(?:(?:concern|consequence|danger|doubt|error|illness|injustice|matter|mistake|problem|risk|sin|situation|threat|violation|warning)s?|injur(?:y|ies)|responsibilit(?:y|ies)|news)$/u;

function matches(text: string) {
    const words = wordTokens(text);
    const tokens = words.map((token, index) => {
        const next = words[index + 1];
        const atLineEnd = !next || lineBreak.test(text.slice(token.end, next.start));
        return { ...token, atLineEnd, sung: sungSpellings(token.spelling, atLineEnd) };
    });
    const highlights: (Emphasis & { first: number; last: number; stretch: number })[] = [];
    for (let index = 0; index < tokens.length; index++) {
        for (let size = Math.min(maxPhraseSize, tokens.length - index); size > 0; size--) {
            const last = index + size - 1;
            const phraseTokens = tokens.slice(index, index + size);
            const joins = phraseTokens.slice(1).map((token, part) => text.slice(phraseTokens[part].end, token.start));
            if (joins.some(join => !phraseJoin.test(join) && !commaJoin.test(join))) continue;
            const literal = phraseTokens.map(token => keywordSpelling(token.spelling));
            const expanded = phraseTokens.map(token => token.expanded);
            const phrase = literal.join(" ");
            let keyword = keywords.get(phrase) ?? keywords.get(expanded.map(keywordSpelling).join(" "));
            let theme = keyword?.theme ?? turkishMatch(expanded);
            let stretch = 0;
            if (!theme && phraseTokens.some(token => token.sung.length)) {
                const signature = literal.map(runSignature).join(" ");
                const candidates = stretchableKeywords.get(signature);
                const match = candidates?.find(({ words }) => words.every((word, part) => canStretch(literal[part], word, phraseTokens[part].atLineEnd)));
                if (match) {
                    keyword = match.keyword;
                    theme = keyword.theme;
                    stretch = literal.at(-1)!.length - match.words.at(-1)!.length;
                } else {
                    const shortened = phraseTokens.map(token => token.sung.at(-1) ?? token.spelling);
                    const spellings = [shortened];
                    phraseTokens.forEach((token, part) => {
                        for (const alternative of token.sung.slice(0, -1)) {
                            spellings.push(shortened.map((word, offset) => offset === part ? alternative : word));
                        }
                    });
                    for (const spelling of spellings) {
                        const full = spelling.map(expandProgressive);
                        keyword = keywords.get(full.map(keywordSpelling).join(" "));
                        theme = keyword?.theme ?? turkishMatch(full);
                        if (!theme) continue;
                        stretch = literal.at(-1)!.length - spelling.at(-1)!.length;
                        break;
                    }
                }
            }
            if (!theme) continue;
            const start = tokens[index].start;
            let end = tokens[last].end;
            if (!keyword?.allowComma && joins.some(join => comma.test(join))) continue;
            if ((keyword?.trailingApostrophe || (stretch > 0 && shortProgressive.test(tokens[last].sung.at(-1) ?? "")))
                && closingApostrophe.test(text.slice(end))) end++;
            if (keyword?.question) {
                const punctuation = /^[\t ]*[?？]/.exec(text.slice(end));
                if (!punctuation) continue;
                end += punctuation[0].length;
            }
            if (size === 1 && theme === "us" && text.slice(start, end) === "US") continue;
            const next = tokens[index + 1];
            if (next && phraseJoin.test(text.slice(end, next.start))) {
                if (phrase === "her" && /^(gece(?:leri|nin)?|gun(?:u|ler)?|an|sey|kez|yer|saat|zaman|defa|sabah|aksam)$/.test(next.word)) break;
                if (phrase === "high" && /^(schools?|streets?|courts?|chairs?|heels?|scores?)$/.test(next.word)) break;
                if (size === 1 && theme === "burial" && runSignature(phrase) === "grave" && graveAdjectiveNoun.test(next.word)) break;
            }
            highlights.push({ start, end, theme, first: index, last, stretch });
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
    for (const word of text.replace(/ʼ/g, "’").matchAll(/[\p{L}\p{M}]+(?:['’‘‐‑-][\p{L}\p{M}]+)*/gu)) {
        const start = word.index!;
        let end = start + word[0].length;
        const original = spelling(word[0]);
        if (closingApostrophe.test(text.slice(end)) && (shortProgressive.test(original) || droppedG.test(original)
            || keywords.get(keywordSpelling(original))?.trailingApostrophe)) end++;
        add(offset, start, false);
        add(start, end, true);
        offset = end;
    }
    add(offset, text.length, false);
    return parts;
}

function divideWordTime(word: LyricWord, offset: number) {
    const tokens = wordTokens(word.text);
    const start = tokens[0]?.start ?? 0;
    const length = Math.max(1, (tokens.at(-1)?.end ?? word.text.length) - start);
    const fraction = Math.max(0, Math.min(1, (offset - start) / length));
    const duration = Number.isFinite(word.endMs) ? word.endMs - word.startMs : 500;
    return word.startMs + duration * fraction;
}

/** Sung syllables with no meaning: "la", "lay", "layla", "lalayla", "na na", "da dai". */
const VOCABLE = /^(?:[lnd]+a+y*|d+a+i+)+$/iu;

/** A line of only vocables ("Lalayla layla lay la lala") gets no themes: its "lay" is not the word "lay". */
function isVocableLine(text: string) {
    const words = text.toLowerCase().match(/\p{L}+/gu) ?? [];
    return words.length > 0 && words.every(word => VOCABLE.test(word));
}

export function prepareLyricEmphasis(line: LyricLine): { cues: Cue[]; pieces: Piece[] } {
    if (isVocableLine(line.text)) return { cues: [], pieces: [{ text: line.text, words: line.words }] };
    const { highlights, count } = matches(line.text);
    if (!highlights.length) return { cues: [], pieces: [{ text: line.text, words: line.words }] };
    const timedWords = line.words?.map(word => word.text).join("") === line.text ? line.words : undefined;
    const words = positionWords(timedWords);
    const duration = Number.isFinite(line.endMs) ? line.endMs - line.startMs : Math.max(1600, count * 500);
    const ending = highlights.at(-1);
    const hold = !words && count > 1 && ending?.last === count - 1 && ending.theme !== "person" && ending.stretch > 0
        ? Math.min(1, 0.32 + ending.stretch * 0.16) : 0;
    const fallbackTime = (position: number) => line.startMs + duration * (position + (position === count ? hold : 0)) / (count + hold);
    const cues = highlights.map(({ first, last, stretch, ...highlight }): Cue => {
        const overlaps = words?.filter(word => word.start < highlight.end && word.end > highlight.start);
        const firstWord = overlaps?.[0];
        const lastWord = overlaps?.at(-1);
        return {
            ...highlight,
            automatic: highlight.theme !== "person" || runSignature(spelling(line.text.slice(highlight.start, highlight.end))) === "me",
            particles: !colorOnlyThemes.has(highlight.theme),
            startMs: firstWord ? divideWordTime(firstWord.word, highlight.start - firstWord.start) : fallbackTime(first),
            endMs: lastWord ? divideWordTime(lastWord.word, highlight.end - lastWord.start) : fallbackTime(last + 1),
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
