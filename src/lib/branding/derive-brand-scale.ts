import { hexToRgb, normalizeHex, contrastRatio, type Rgb } from './contrast';

export type BrandScale = {
  readonly primary: string;
  readonly deep: string;
  readonly mild: string;
  readonly subtle: string;
  readonly onPrimary: string;
};

type Hsl = { h: number; s: number; l: number };

function rgbToHsl({ r, g, b }: Rgb): Hsl {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return { h: h / 6, s, l };
}

function hslToHex({ h, s, l }: Hsl): string {
  const hue = (p: number, q: number, tRaw: number): number => {
    let t = tRaw;
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  let r: number;
  let g: number;
  let b: number;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue(p, q, h + 1 / 3);
    g = hue(p, q, h);
    b = hue(p, q, h - 1 / 3);
  }
  const toHex = (c: number): string =>
    Math.round(c * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

const clamp = (n: number): number => Math.min(1, Math.max(0, n));

export function deriveBrandScale(hex: string): BrandScale {
  const primary = normalizeHex(hex);
  const hsl = rgbToHsl(hexToRgb(primary));

  const deep = hslToHex({ ...hsl, l: clamp(hsl.l - 0.16) });
  const mild = hslToHex({ ...hsl, l: clamp(hsl.l + 0.14) });
  const subtle = hslToHex({ h: hsl.h, s: clamp(hsl.s * 0.55), l: 0.94 });

  const white = '#ffffff';
  const dark = '#111827';
  const onPrimary =
    contrastRatio(white, primary) >= contrastRatio(dark, primary)
      ? white
      : dark;

  return { primary, deep, mild, subtle, onPrimary };
}
