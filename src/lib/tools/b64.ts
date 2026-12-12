// Base64 estándar y URL-safe, seguro con Unicode (TextEncoder).

export function bytesToB64(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

export function b64ToBytes(b64: string): Uint8Array {
  const clean = b64.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  const pad = clean.length % 4 === 0 ? clean : clean + "=".repeat(4 - (clean.length % 4));
  const bin = atob(pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function b64Encode(text: string, urlSafe = false): string {
  const bytes = new TextEncoder().encode(text);
  let out = bytesToB64(bytes);
  if (urlSafe) out = out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return out;
}

export function b64Decode(b64: string): string {
  const bytes = b64ToBytes(b64);
  return new TextDecoder().decode(bytes);
}

/** true si el texto parece Base64 válido y decodifica a UTF-8 imprimible.
 *  Heurística: exige formato y que el resultado tenga pocos caracteres
 *  de control (evita ofrecer "decodificados" con basura para texto normal). */
export function esB64(texto: string): boolean {
  const t = texto.trim();
  if (!t || !/^[A-Za-z0-9+/\-_]+={0,2}$/.test(t)) return false;
  try {
    const decodificado = b64Decode(t);
    const control = [...decodificado].filter(
      (c) => c.charCodeAt(0) < 9 || (c.charCodeAt(0) > 13 && c.charCodeAt(0) < 32),
    ).length;
    return control / Math.max(1, decodificado.length) < 0.1;
  } catch {
    return false;
  }
}
