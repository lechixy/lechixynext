import type { FinalColor } from "extract-colors/lib/types/Color";

type Lab = { lightness: number; a: number; b: number };
type AlbumPalette = { accents: [string, string, string]; backdrop: string };

// OKLab matrices from https://bottosson.github.io/posts/oklab/
function toLab({ red, green, blue }: FinalColor): Lab {
    const [r, g, b] = [red, green, blue].map(channel => {
        const srgb = channel / 255;
        return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
    });
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return {
        lightness: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    };
}

function linearRgb({ lightness, a, b }: Lab) {
    const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
}

function accentHex(color: Lab, minLightness: number, chromaGain: number) {
    const lightness = Math.min(0.93, Math.max(minLightness, color.lightness));
    let low = 0;
    let high = chromaGain;
    for (let i = 0; i < 10; i++) {
        const scale = (low + high) / 2;
        if (linearRgb({ lightness, a: color.a * scale, b: color.b * scale }).every(channel => channel >= 0 && channel <= 1)) {
            low = scale;
        } else {
            high = scale;
        }
    }
    const rgb = linearRgb({ lightness, a: color.a * low, b: color.b * low });
    return "#" + rgb.map(channel => {
        const srgb = channel <= 0.0031308 ? channel * 12.92 : 1.055 * (channel ** (1 / 2.4)) - 0.055;
        return Math.round(255 * srgb).toString(16).padStart(2, "0");
    }).join("");
}

export function getAlbumPalette(colors: FinalColor[]): AlbumPalette | null {
    if (!colors.length) return null;
    const swatches = colors.map(swatch => {
        const lab = toLab(swatch);
        const chroma = Math.hypot(lab.a, lab.b);
        const brightness = Math.max(0, 1 - Math.abs(lab.lightness - 0.8) * 1.8);
        const score = Math.min(chroma / 0.2, 1) * 0.48 + brightness * 0.39 + Math.sqrt(swatch.area) * 0.13;
        return { ...lab, chroma, score, swatch };
    });

    const substantial = swatches.filter(({ swatch }) => swatch.area >= 0.008);
    const usable = substantial.length ? substantial : swatches;
    const colorful = usable.filter(swatch => swatch.chroma >= 0.035);
    const ranked = [...(colorful.length ? colorful : usable)].sort((a, b) => b.score - a.score);
    const selected = [ranked[0]];
    for (const swatch of ranked.slice(1)) {
        if (selected.every(color => Math.hypot(swatch.a - color.a, swatch.b - color.b) >= 0.058)) {
            selected.push(swatch);
            if (selected.length === 3) break;
        }
    }
    const [primary, secondary, tertiary] = selected;
    const darkest = usable.reduce((a, b) => a.lightness < b.lightness ? a : b);
    return {
        accents: [
            accentHex(primary, 0.82, 1.15),
            accentHex(secondary ?? primary, 0.88, 1),
            accentHex(tertiary ?? secondary ?? primary, 0.92, 0.86),
        ],
        backdrop: `color-mix(in srgb, ${darkest.swatch.hex} ${Math.round(33 - darkest.lightness * 13)}%, #090b13)`,
    };
}
