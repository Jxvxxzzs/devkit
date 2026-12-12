// Color: hex<->rgb<->hsl, luminancia y contraste WCAG 2.1.

export interface Rgb { r: number; g: number; b: number }
export interface Hsl { h: number; s: number; l: number }

export function hexARgb(hex: string): Rgb | null {
  let h = hex.trim().replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

export function rgbAHex({ r, g, b }: Rgb): string {
  const c = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

export function rgbAHsl({ r, g, b }: Rgb): Hsl {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0));
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslARgb({ h, s, l }: Hsl): Rgb {
  const sn = s / 100, ln = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sn * Math.min(ln, 1 - ln);
  const f = (n: number) => ln - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
}

/** Luminancia relativa WCAG 2.1 (0..1). */
export function luminancia({ r, g, b }: Rgb): number {
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Ratio de contraste WCAG (1..21). */
export function contraste(a: Rgb, b: Rgb): number {
  const la = luminancia(a), lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export interface VeredictoWcag {
  ratio: number;
  aaTextoNormal: boolean; // >= 4.5
  aaTextoGrande: boolean; // >= 3
  aaaTextoNormal: boolean; // >= 7
  aaaTextoGrande: boolean; // >= 4.5
}

export function veredictoWcag(frente: Rgb, fondo: Rgb): VeredictoWcag {
  const ratio = Math.round(contraste(frente, fondo) * 100) / 100;
  return {
    ratio,
    aaTextoNormal: ratio >= 4.5,
    aaTextoGrande: ratio >= 3,
    aaaTextoNormal: ratio >= 7,
    aaaTextoGrande: ratio >= 4.5,
  };
}

/** Mejor texto (negro/blanco) sobre un fondo dado, por contraste. */
export function textoLegible(fondo: Rgb): "#000000" | "#ffffff" {
  return contraste(fondo, { r: 0, g: 0, b: 0 }) >= contraste(fondo, { r: 255, g: 255, b: 255 })
    ? "#000000" : "#ffffff";
}
