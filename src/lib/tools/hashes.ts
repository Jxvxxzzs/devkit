// Hashes: SHA-1/256/384/512 (WebCrypto) y MD5 (implementación propia
// compacta, verificada con los vectores de prueba de RFC 1321).

export type HashFn = (texto: string) => Promise<string>;

export function toHex(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sha1(texto: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(texto)));
}
export async function sha256(texto: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto)));
}
export async function sha384(texto: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-384", new TextEncoder().encode(texto)));
}
export async function sha512(texto: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-512", new TextEncoder().encode(texto)));
}

// ---- MD5 ----------------------------------------------------------------
// RFC 1321 con aritmética BigInt (sin trampas de int32 de JS);
// verificada contra los vectores de RFC y node:crypto.

const MASK = 0xffffffffn;
const S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
const K = Array.from({ length: 64 }, (_, i) =>
  BigInt(Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32)));

function md5(bytes: Uint8Array): string {
  const ml = bytes.length;
  const withLen = (((ml + 8) >> 6) + 1) << 6;
  const msg = new Uint8Array(withLen);
  msg.set(bytes);
  msg[ml] = 0x80;
  const bits = BigInt(ml * 8);
  for (let i = 0; i < 8; i++) msg[withLen - 8 + i] = Number((bits >> BigInt(8 * i)) & 0xffn);

  let a = 0x67452301n, b = 0xefcdab89n, c = 0x98badcfen, d = 0x10325476n;
  const add = (x: bigint, y: bigint): bigint => (x + y) & MASK;
  const rotl = (x: bigint, n: number): bigint => ((x << BigInt(n)) | (x >> BigInt(32 - n))) & MASK;
  const inv = (x: bigint): bigint => MASK ^ x;

  for (let chunk = 0; chunk < withLen; chunk += 64) {
    const M = Array.from({ length: 16 }, (_, i) =>
      BigInt((msg[chunk + 4 * i] | (msg[chunk + 4 * i + 1] << 8) |
        (msg[chunk + 4 * i + 2] << 16) | (msg[chunk + 4 * i + 3] << 24)) >>> 0));
    const A = a, B = b, C = c, D = d;
    for (let i = 0; i < 64; i++) {
      let f: bigint, g: number;
      if (i < 16) { f = (b & c) | (inv(b) & d); g = i; }
      else if (i < 32) { f = (d & b) | (inv(d) & c); g = (5 * i + 1) % 16; }
      else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) % 16; }
      else { f = c ^ (b | inv(d)); g = (7 * i) % 16; }
      f = add(add(add(f, a), K[i]), M[g]);
      a = d; d = c; c = b;
      b = add(b, rotl(f, S[i]));
    }
    a = add(a, A); b = add(b, B); c = add(c, C); d = add(d, D);
  }
  const hex = (x: bigint): string => {
    let s = "";
    for (let i = 0; i < 4; i++) s += ((x >> BigInt(8 * i)) & 0xffn).toString(16).padStart(2, "0");
    return s;
  };
  return hex(a) + hex(b) + hex(c) + hex(d);
}

export function md5Hex(texto: string): string {
  return md5(new TextEncoder().encode(texto));
}

export const HASHES: { nombre: string; fn: (t: string) => Promise<string> | string }[] = [
  { nombre: "MD5", fn: md5Hex },
  { nombre: "SHA-1", fn: sha1 },
  { nombre: "SHA-256", fn: sha256 },
  { nombre: "SHA-384", fn: sha384 },
  { nombre: "SHA-512", fn: sha512 },
];
