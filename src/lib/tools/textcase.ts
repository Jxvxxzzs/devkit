// Conversión de casos de texto y utilidades de escritura para devs.

export interface Casos {
  camel: string;
  pascal: string;
  snake: string;
  kebab: string;
  constant: string;
  titulo: string;
  slug: string;
}

function palabras(texto: string): string[] {
  return texto
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

export function convertirCasos(texto: string): Casos {
  const p = palabras(texto).map((w) => w.toLowerCase());
  const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
  return {
    camel: p.map((w, i) => (i === 0 ? w : cap(w))).join(""),
    pascal: p.map(cap).join(""),
    snake: p.join("_"),
    kebab: p.join("-"),
    constant: p.map((w) => w.toUpperCase()).join("_"),
    titulo: p.map(cap).join(" "),
    slug: p.join("-"),
  };
}

export function contarTexto(texto: string): {
  caracteres: number; sinEspacios: number; palabras: number; lineas: number; bytes: number;
} {
  return {
    caracteres: [...texto].length,
    sinEspacios: texto.replace(/\s/g, "").length,
    palabras: texto.trim() ? texto.trim().split(/\s+/).length : 0,
    lineas: texto ? texto.split("\n").length : 0,
    bytes: new TextEncoder().encode(texto).length,
  };
}
