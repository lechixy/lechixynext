import type { LyricLine, LyricWord } from "./lyrics";
import { lyricThemes, type LyricThemeEntry, type LyricThemeStyle } from "./lyricThemes";

const themes = {
    love: { colors: ["#ffe0ee", "#ff4f93"], middle: "#ff9ccb", symbols: ["", ""], direction: -1, motion: "heart", letters: "heartbeat" },
    kiss: { colors: ["#ffd9e6", "#ff3d83"], middle: "#ff9fc0", symbols: ["", ""], direction: -1, motion: "kiss", letters: "breathe" },
    bleed: { colors: ["#ffc8c1", "#fe485d"], middle: "#fe7e80", symbols: ["♦", "·"], direction: 1, motion: "drop", letters: "melt" },
    pretty: { colors: ["#fff0fb", "#b18cff"], middle: "#f2c1ff", symbols: ["", ""], direction: -1, motion: "petalFall", letters: "bloom" },
    night: { colors: ["#e6ebff", "#7988fd"], middle: "#a9b6ff", symbols: ["", ""], direction: -1, motion: "moonrise" },
    forever: { colors: ["#d6fff6", "#9a8dff"], middle: "#8fe3f2", symbols: ["∞", "✧"], direction: -1, motion: "orbit", letters: "stretch" },
    time: { colors: ["#fff2c9", "#f4976c"], middle: "#ffcf8a", symbols: ["", ""], direction: -1, motion: "clock" },
    goodbye: { colors: ["#e2ecff", "#9685e1"], middle: "#b9b6f2", symbols: ["", ""], direction: 1, motion: "paperPlane", letters: "dissolve" },
    death: { colors: ["#efeaf7", "#948ebf"], middle: "#aca5cc", symbols: ["", ""], direction: 1, motion: "ghost", letters: "dissolve" },
    cops: { colors: ["#fec7cb", "#5c9dff"], middle: "#c9b3ff", symbols: ["", ""], direction: -1, motion: "siren" },
    surprise: { colors: ["#fffbd0", "#ff9d4d"], middle: "#ffe07a", symbols: ["", ""], direction: -1, motion: "starburst", letters: "hop" },
    disgust: { colors: ["#f0ffc4", "#74b84a"], middle: "#bfe873", symbols: ["", ""], direction: -1, motion: "dizzy", letters: "shiver" },
    lie: { colors: ["#ffe0f7", "#967cfe"], middle: "#d3a9ff", symbols: ["◇", "×"], direction: 1, motion: "mirage", letters: "flip" },
    baby: { colors: ["#ffe9d9", "#ff83a8"], middle: "#ffb7c0", symbols: ["", ""], direction: -1, motion: "heart", letters: "hop" },
    girl: { colors: ["#fff0f6", "#e08bf5"], middle: "#ffc0e4", symbols: ["", ""], direction: -1, motion: "petalFall" },
    mine: { colors: ["#fff7cf", "#e79ad8"], middle: "#ffd68a", symbols: ["", "✦"], direction: -1, motion: "key", letters: "gather" },
    person: { colors: ["#edf7ff", "#9aa0ff"], middle: "#bcd4ff", symbols: ["✧", "○"], direction: -1, motion: "glimmer" },
    fire: { colors: ["#fff3a8", "#fe4e30"], middle: "#ffa94d", symbols: ["", ""], direction: -1, motion: "flame", letters: "ignite" },
    morning: { colors: ["#fff6cf", "#ff9b84"], middle: "#ffd08a", symbols: ["", ""], direction: -1, motion: "sunrise", letters: "rise" },
    forbidden: { colors: ["#ffd3d8", "#f84988"], middle: "#ff7d92", symbols: ["", "×"], direction: 1, motion: "verdict", letters: "shake" },
    permitted: { colors: ["#edffe0", "#3fcf95"], middle: "#a9f3b4", symbols: ["", "✓"], direction: -1, motion: "verdict" },
    home: { colors: ["#fff3cf", "#d98a72"], middle: "#ffc68f", symbols: ["", ""], direction: -1, motion: "house" },
    chaos: { colors: ["#ffe6f5", "#8c80ff"], middle: "#e58cff", symbols: ["※", "↝"], direction: 1, motion: "glimmer", letters: "glitch" },
    alone: { colors: ["#e8eefc", "#8393c7"], middle: "#a4b2d6", symbols: ["", ""], direction: 1, motion: "moonrise", letters: "shrink" },
    steam: { colors: ["#f4ffff", "#8fc3d8"], middle: "#bfe9ef", symbols: ["", ""], direction: -1, motion: "puff", letters: "float" },
    harm: { colors: ["#ffd9c4", "#f45a59"], middle: "#ff9478", symbols: ["", ""], direction: 1, motion: "crack", letters: "crumble" },
    benefit: { colors: ["#f2ffd2", "#57c98d"], middle: "#b4ef9f", symbols: ["+", "✧"], direction: -1, motion: "lift", letters: "rise" },
    call: { colors: ["#e3fff2", "#5bb2ff"], middle: "#9fead9", symbols: ["", ""], direction: -1, motion: "phone", letters: "shiver" },
    interval: { colors: ["#f7f0ff", "#9aa6dc"], middle: "#c8c0ef", symbols: ["Ⅱ", "·"], direction: -1, motion: "steady" },
    message: { colors: ["#e8f7ff", "#6d96ff"], middle: "#a5d4ff", symbols: ["", ""], direction: -1, motion: "chat" },
    friend: { colors: ["#fff4d2", "#ff9fa8"], middle: "#ffcf9c", symbols: ["", ""], direction: -1, motion: "toast", letters: "hop" },
    sleep: { colors: ["#e9ecff", "#8c86eb"], middle: "#b3b2f2", symbols: ["", ""], direction: -1, motion: "moonrise", letters: "breathe" },
    reassurance: { colors: ["#e6fff4", "#8bbbe6"], middle: "#b5e6dc", symbols: ["", ""], direction: -1, motion: "umbrella", letters: "breathe" },
    joy: { colors: ["#fff9c0", "#ff9f5a"], middle: "#ffd95e", symbols: ["", ""], direction: -1, motion: "confetti", letters: "hop" },
    magic: { colors: ["#f3e8ff", "#997afe"], middle: "#c89cff", symbols: ["", ""], direction: -1, motion: "starburst", letters: "float" },
    impact: { colors: ["#fff0b8", "#ff5a3c"], middle: "#ffa95e", symbols: ["", ""], direction: 1, motion: "starburst", letters: "shake" },
    sad: { colors: ["#e2e9ff", "#7d90dc"], middle: "#a4b4e6", symbols: ["", ""], direction: 1, motion: "tear", letters: "sink" },
    absence: { colors: ["#eee6f7", "#998eb7"], middle: "#b9acd0", symbols: ["", ""], direction: 1, motion: "ghost", letters: "dissolve" },
    snow: { colors: ["#fbfeff", "#92c8f5"], middle: "#cdeaff", symbols: ["", "❄"], direction: 1, motion: "snowfall" },
    rain: { colors: ["#e0f3ff", "#5996ea"], middle: "#9fcaf5", symbols: ["", ""], direction: 1, motion: "downpour" },
    winter: { colors: ["#f3fbff", "#8597ea"], middle: "#bcd4fb", symbols: ["", "❄"], direction: 1, motion: "snowfall", letters: "shiver" },
    autumn: { colors: ["#fff0b0", "#e66c40"], middle: "#f5a452", symbols: ["", ""], direction: 1, motion: "leafFall", letters: "sway" },
    spring: { colors: ["#f4ffd6", "#ff9fc4"], middle: "#b9efa0", symbols: ["", ""], direction: -1, motion: "petalFall", letters: "bloom" },
    summer: { colors: ["#fffbc4", "#ff7f5c"], middle: "#ffcf55", symbols: ["", ""], direction: -1, motion: "sunrise" },
    rose: { colors: ["#ffd3dd", "#fe4477"], middle: "#fe7a98", symbols: ["", ""], direction: -1, motion: "petalFall", letters: "bloom" },
    violet: { colors: ["#f5e0ff", "#9c78ff"], middle: "#bf97ff", symbols: ["", ""], direction: -1, motion: "petalFall" },
    daisy: { colors: ["#ffffff", "#ffc94a"], middle: "#fff3b0", symbols: ["", ""], direction: -1, motion: "sprout" },
    tulip: { colors: ["#ffe6c4", "#f0568c"], middle: "#ff9f8f", symbols: ["", ""], direction: -1, motion: "sprout", letters: "sway" },
    blessing: { colors: ["#fffbe0", "#9fdcc4"], middle: "#f0e0a0", symbols: ["✦", "◌"], direction: -1, motion: "halo" },
    eye: { colors: ["#e0fff6", "#4f97ef"], middle: "#8fe0e8", symbols: ["", ""], direction: -1, motion: "blink" },
    dream: { colors: ["#f0e9ff", "#9f90f2"], middle: "#bcc2ff", symbols: ["", "✦"], direction: -1, motion: "cloud", letters: "float" },
    cold: { colors: ["#effcff", "#4fb4ea"], middle: "#a6e5fb", symbols: ["❄", "·"], direction: 1, motion: "frost", letters: "shiver" },
    warm: { colors: ["#fff6c8", "#ff8d74"], middle: "#ffc58a", symbols: ["", ""], direction: -1, motion: "dawnLight", letters: "breathe" },
    blond: { colors: ["#fffad8", "#e0ae48"], middle: "#f8dd8c", symbols: ["✦", "✧"], direction: -1, motion: "gloss" },
    auburn: { colors: ["#ffe8c8", "#d17c53"], middle: "#e0a06c", symbols: ["✧", "·"], direction: -1, motion: "gloss" },
    brunette: { colors: ["#f6dfd6", "#ab81c9"], middle: "#d19b97", symbols: ["✦", "◌"], direction: -1, motion: "gloss" },
    hope: { colors: ["#f2ffd4", "#5bd0d0"], middle: "#a6f0b8", symbols: ["", ""], direction: -1, motion: "dawnLight", letters: "rise" },
    gem: { colors: ["#f2ffff", "#a78cff"], middle: "#a9dcff", symbols: ["", ""], direction: -1, motion: "gem" },
    money: { colors: ["#fff8c9", "#cf9330"], middle: "#ffd257", symbols: ["", ""], direction: -1, motion: "coin" },
    card: { colors: ["#eaf7ff", "#8086fc"], middle: "#a9c4ff", symbols: ["", "✦"], direction: -1, motion: "deal" },
    embrace: { colors: ["#ffe6e4", "#e67cb0"], middle: "#ffafc0", symbols: ["", ""], direction: -1, motion: "heart", letters: "gather" },
    curiosity: { colors: ["#f8eaff", "#7fa8ff"], middle: "#c4b0ff", symbols: ["?", "?"], direction: -1, motion: "orbit", letters: "sway" },
    heavy: { colors: ["#ece0de", "#998eb6"], middle: "#b9a3b3", symbols: ["", ""], direction: 1, motion: "gravity", letters: "shrink" },
    light: { colors: ["#f4fffb", "#7fcfe6"], middle: "#b4eee6", symbols: ["❧", "·"], direction: -1, motion: "flutter", letters: "float" },
    angel: { colors: ["#fffdf0", "#b3a4f5"], middle: "#e8d6ff", symbols: ["", ""], direction: -1, motion: "wings", letters: "float" },
    rhythm: { colors: ["#ffd1f5", "#8e7ffe"], middle: "#e88cf5", symbols: ["", "♪"], direction: -1, motion: "stave", letters: "hop" },
    dice: { colors: ["#ffffff", "#a886f0"], middle: "#e9d6ff", symbols: ["", ""], direction: -1, motion: "diceRoll", letters: "tumble" },
    falling: { colors: ["#e6e3ff", "#8b83f8"], middle: "#aaa0ea", symbols: ["", ""], direction: 1, motion: "gravity", letters: "fall" },
    poison: { colors: ["#f3ffb0", "#51ac5c"], middle: "#a7e05c", symbols: ["", ""], direction: 1, motion: "potion", letters: "melt" },
    pink: { colors: ["#fff0f8", "#ff4fa3"], middle: "#ffa6d3", symbols: ["", ""], direction: -1, motion: "paint" },
    blue: { colors: ["#e0f6ff", "#5d8fff"], middle: "#7fbcff", symbols: ["", ""], direction: -1, motion: "paint" },
    red: { colors: ["#ffd8d2", "#ff4858"], middle: "#fe7f78", symbols: ["", ""], direction: -1, motion: "paint" },
    green: { colors: ["#efffd2", "#07b16a"], middle: "#7ee08c", symbols: ["", ""], direction: -1, motion: "paint" },
    yellow: { colors: ["#fffde0", "#f5b700"], middle: "#ffe562", symbols: ["", ""], direction: -1, motion: "paint" },
    purple: { colors: ["#f5e2ff", "#a275fd"], middle: "#bf8ffe", symbols: ["", ""], direction: -1, motion: "paint" },
    orange: { colors: ["#fff0d2", "#ff6a1a"], middle: "#ffad55", symbols: ["", ""], direction: -1, motion: "paint" },
    white: { colors: ["#ffffff", "#cfe0f7"], middle: "#f2f7ff", symbols: ["", ""], direction: -1, motion: "paint" },
    black: { colors: ["#d9d5e8", "#958fb9"], middle: "#aba4d1", symbols: ["", ""], direction: 1, motion: "paint" },
    gray: { colors: ["#f4f6f9", "#8b96a7"], middle: "#b9c1cd", symbols: ["", ""], direction: 1, motion: "paint" },
    brown: { colors: ["#ffe9d0", "#c68263"], middle: "#da9b6e", symbols: ["", ""], direction: -1, motion: "paint" },
    danger: { colors: ["#fff0a0", "#ff5038"], middle: "#ffb038", symbols: ["", ""], direction: 1, motion: "siren", letters: "shake" },
    price: { colors: ["#f3ffd8", "#62b79c"], middle: "#b2e2a4", symbols: ["", ""], direction: -1, motion: "coin" },
    hesitation: { colors: ["#f0eaff", "#8f97cc"], middle: "#bfb9ea", symbols: ["…", "?"], direction: -1, motion: "steady", letters: "shiver" },
    thunder: { colors: ["#fffbd0", "#8185fd"], middle: "#c9b8ff", symbols: ["", ""], direction: 1, motion: "electric", letters: "shake" },
    flood: { colors: ["#ddfbff", "#4a99e9"], middle: "#7cc4ea", symbols: ["", ""], direction: 1, motion: "tide", letters: "wave" },
    speed: { colors: ["#efffe2", "#35c3e0"], middle: "#8ff0c0", symbols: ["", ""], direction: -1, motion: "shootingStar", letters: "rush" },
    flash: { colors: ["#ffffff", "#ffbf4a"], middle: "#fff0a8", symbols: ["", ""], direction: -1, motion: "camera", letters: "flicker" },
    hero: { colors: ["#fff6cc", "#fb5148"], middle: "#ffbf6a", symbols: ["", ""], direction: -1, motion: "starburst", letters: "rise" },
    stars: { colors: ["#fffbe6", "#8c9cff"], middle: "#cfd2ff", symbols: ["", ""], direction: -1, motion: "shootingStar" },
    zero: { colors: ["#f0f7ff", "#7c93cf"], middle: "#b0c4e8", symbols: ["0", ""], direction: -1, motion: "numeral", letters: "shrink" },
    song: { colors: ["#eaf8ff", "#a184ff"], middle: "#b0c8ff", symbols: ["", "♫"], direction: -1, motion: "stave", letters: "wave" },
    dance: { colors: ["#ffe6f7", "#b369ff"], middle: "#ff94dd", symbols: ["", "✦"], direction: -1, motion: "facets", letters: "sway" },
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
    death: "died|die|dying|dead|death|öldü|öldüm|öldün|ölür|ölmek|ölüm|ölü|ölüyorum|öldürmek|öldürdüm|öldürdün|öldürdü|killed|geber|gebermek|geberdi|kill|kills|killing|killin'|dies",
    cops: "cop|cops|police|polis|polisler|polislerim|polislerce",
    surprise: "ay|ayy|ayyy|hey|wow|whoa|no way|vay|vay be|vayy|oy|uy|oha|aman|yuh",
    disgust: "ew|eww|yuck|ugh|ıyy|ıy|iğrenç|iğreniyorum|tiksinti|tiksindim|nasty|gross|pis",
    lie: "lie|lies|lied|lying|liar|yalan|yalanlar|yalanın|yalancı|yalan söyle|yalan söyledin",
    baby: "baby|babe|babies|bebeğim|bebeğime|bebek",
    girl: "girl|girls|kız|kızım|kızlar",
    mine: "mine|benim|benimki|benimsin",
    person: "you|me|he|she|her|him|ona|onu|onun",
    fire: "fire|fires|flame|flames|blaze|inferno|wildfire|on fire|fever|burn|burned|burnt|yangın|ateş|alev|yanık|yanmak|yanar|yanıyor|tutuştu|burns|burning|burnin'",
    morning: "morning|mornings|good morning|dawn|sunrise|sun rise|sabah|sabahlar|günaydın|şafak|tan vakti|gün doğumu|güneş doğuyor",
    forbidden: "haram|forbidden|prohibited|unlawful|illegal|sinful|yasak|yasa dışı|yasadışı|günah",
    permitted: "halal|helal|permitted|permissible|lawful|allowed|meşru|helal olsun",
    home: "home|homes|house|houses|at home|go home|ev|yuva|hane",
    chaos: "chaos|chaotic|a mess|messy|all mixed up|tangled|confused|karmakarışık|karmaşık|karışık|allak bullak|darmadağın",
    alone: "alone|lonely|loneliness|all alone|by myself|yalnız|yalnızlık|tek başına|tek başımayım|bir başıma",
    steam: "steam|vapor|vapour|mist|buhar|buğu|buharlaşmak",
    harm: "harm|harms|harmful|damage|damaged|hurt|hurts|zarar|zararlı|hasar|ziyan|zarar ver|hurting|hurtin'|suffer|suffers|suffered|suffering|sufferin'|acı çek|acı çektim|acı çekiyorum|acı çekiyorsun",
    benefit: "benefit|benefits|helpful|useful|advantage|fayda|faydalı|yarar|yararlı|fayda sağla",
    call: "call|calls|calling|called|call me|ring me|phone|phone me|ara|beni ara|telefon et|rang|ringing|ringin'",
    interval: "break|pause|interval|intermission|take a break|mola|bir ara|ara sıra|ara ver|ara vermek",
    message: "message|messages|messaged|text|texts|texted|text me|message me|send a message|send me a message|mesaj|mesaj at|mesaj gönder|mesaj yaz|yaz bana|texting|textin'",
    friend: "friend|friends|friendship|best friend|mate|buddy|arkadaş|arkadaşlık|dost|dostum|dostluk|kanka|eş dost|eşe dosta|eşi dostu",
    sleep: "sleep|sleeps|sleeping|sleepy|asleep|rest|nap|uyku|uykulu|uyumak|uyuyorum|uyudum|uyudu|uyuyor|uyuyacağım|uyumalıyım|slept|rests|rested|resting|restin'",
    reassurance: "korkma|korkmayın|korkmayasın|don't be afraid|do not fear|fear not|don't worry|no fear|no worries",
    joy: "sevinç|sevin|sevindim|neşe|mutluluk|joy|joyful|delight|happiness|gül bana",
    magic: "büyü|büyülü|sihir|tılsım|magic|magical|spell|enchantment",
    impact: "vur|vurdu|vurdun|vuruyor|vuruş|hit|hits|strike|struck|kick|kicks|kicked|kicking|tekme|tekmeledi|tekmeledin|tekmeliyor|hitting|hittin'|strikes|striking|strikin'",
    sad: "mutsuz|mutsuzluk|üzgün|üzüntü|hüzün|sad|unhappy|sorrow|heartbroken",
    absence: "sensiz|onsuz|bensiz|kimsesiz|without you|without him|without her|loveless|heartless|homeless",
    snow: "kar|kar yağıyor|kar tanesi|snow|snowing|snowflake|snowflakes|snows|snowed",
    rain: "yağmur|sağanak|yağmur yağıyor|rain|raining|rainfall|raindrop|downpour|rains|rained",
    winter: "kış|winter|wintertime",
    autumn: "sonbahar|güz|hazan|hazân|autumn|fall season|this fall|in the fall",
    spring: "ilkbahar|bahar|spring|springtime|spring season",
    summer: "yaz|yaz mevsimi|summer|summertime",
    rose: "gül|güller|gülün|kırmızı gül|pembe gül|rose|roses|red rose|pink rose",
    violet: "menekşe|lavanta|mor gül|lavender|violet|violets|lilac|leylak|purple rose",
    daisy: "papatya|zambak|nergis|beyaz gül|sarı gül|daisy|daisies|lily|lilies|daffodil|white rose|yellow rose",
    tulip: "lale|lâle|karanfil|orkide|çiçek|çiçekler|tulip|tulips|carnation|orchid|flower|flowers|blossom",
    blessing: "mübarek|maşallah|mâşallah|mashallah|masha allah|godbless|god bless|god bless you|bless|bless you|blessed|blessing|allah korusun|blesses",
    eye: "göz|gözler|gözüm|bak|bakış|bakmak|eye|eyes|look|looks|looking|look at me|gaze|glance|see|seeing|seen|i see you|lay eyes on|gazes|gazed|gazing|gazin'|glances|glanced|glancing|glancin'|looked|sees|saw|staring|stare|stares|stared",
    dream: "hayal|hayâl|düş|rüya|rüyâ|dream|dreams|dreaming|fantasy|daydream|dreamed",
    cold: "soğuk|serin|buz|cold|chilly|icy|freezing|cool",
    warm: "sıcak|ılık|sıcacık|hot|warm|warmth",
    blond: "sarışın|sarı saçlı|blond|blonde|fair haired",
    auburn: "kumral|açık kahverengi saçlı|auburn|light brown haired|light brown hair",
    brunette: "esmer|koyu saçlı|brunette|dark haired|dark hair",
    hope: "umut|ümit|umutlu|hope|hopeful|hopes|hoping|hoped",
    gem: "pırlanta|elmas|mücevher|mücevherat|diamond|diamonds|gem|gems|gemstone|jewelry|jewellery|jewel|jewels",
    money: "para|altın|kâr|nakit|money|cash|gold|golden|coins|profit",
    card: "kredi kartı|credit card|credit cards|bank card|debit card",
    embrace: "sarıl|sarılmak|sarıl bana|kucakla|kucaklamak|hug|hugs|hug me|embrace|hold me|hugged|hugging|huggin'|embraces|embraced|embracing|embracin'",
    curiosity: "merak|merak et|merak ediyorum|nasıl|ne|curious|curiosity|wonder|wondering|i wonder|how come|how",
    heavy: "ağır|ağırdır|ağır yük|ağırlık|heavy|heavier|heaviest|weighty|heavy weight",
    light: "hafif|hafifçe|hafiflik|lightweight|light as a feather|light weight|lighter",
    angel: "angel|angels|angelic|guardian angel|melek|melekler|meleğim",
    rhythm: "beat|beats|the beat|rhythm|rhythms|ritim|ritim tut|tempo",
    dice: "zar|zarlar|zar at|dice|die roll|roll the dice",
    falling: "düşmek|düşüyorum|düşüyor|düştüm|düştü|fall|falling|fell|fall down|falls",
    poison: "zehir|zehirli|zehirlemek|poison|poisoned|poisonous|toxic|venom|poisons|poisoning|poisonin'",
    pink: "pembe|pink|rose pink",
    blue: "mavi|lacivert|blue|navy blue|sky blue",
    red: "kırmızı|al renk|red|scarlet|crimson",
    green: "yeşil|green",
    yellow: "sarı|sarısan|yellow",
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
    flood: "flood|flooding|sel|su baskını|taşkın|floods|flooded",
    speed: "fast|faster|fastest|quick|quickly|swift|hız|hızlı|hızla|çabuk",
    flash: "flash|flashes|flashing|flaş|flaş patladı|parlama|ışık parlaması|flashed",
    hero: "hero|heroes|heroine|kahraman|kahramanlar|kahramanlık",
    stars: "star|stars|starlight|yıldız|yıldızlar|yıldız ışığı",
    zero: "zero|sıfır",
    song: "song|songs|şarkı|şarkılar|tune|tunes|ezgi|melody|melodi|lele|le le|le le le|ley ley|leyley",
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
/** Doubles that English does not spell, so two letters are enough to hear them as sung: “yaandım”, “aşkımm”. */
const sungVowels = /^(?:aa|ıı|ii|öö|uu|üü)$/u;
const sungEndings = /^(?:çç|hh|kk|mm|şş|vv|yy)$/u;

/**
 * Whether a letter written more than once is held by the singer. `next` is the letter after it, "" at the word's end.
 * “-aat” is how words like “kanaat” are spelled.
 */
function isHeld(run: string, next: string, atLineEnd: boolean) {
    return run.length > 2 || (run.length === 2 && ((atLineEnd && vowel.test(run[0]))
        || (sungVowels.test(run) && !(run === "aa" && next === "t")) || (!next && sungEndings.test(run))));
}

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
    ["aurora", "kuzey", "ışık ışığ"], ["hourglass", "kum", "saat"], ["card", "kredi", "kart"], ["thunder", "gök", "gürültü"], ["friend", "eş", "dost"],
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

const frontHarmony = new Set(["alkol", "haps", "hayal", "hayâl", "helal", "helâl", "ihtimal", "kabr", "kalp", "kalb", "kristal", "saat", "vakt", "yar", "yâr"]);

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
    const stretched = Array.from(word.matchAll(repeatedLetters))
        .filter(({ 0: run, index }) => isHeld(run, word.charAt(index! + run.length), atLineEnd));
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
        return run === expected || (run.startsWith(expected) && isHeld(run, runs[index + 1]?.[0] ?? "", atLineEnd));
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
