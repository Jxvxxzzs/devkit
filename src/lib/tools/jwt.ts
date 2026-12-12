// Decodificador JWT: parsea header/payload (base64url), humaniza claims
// de tiempo y advierte sobre algoritmos peligrosos. NO verifica firma.

export interface JwtPart {
  raw: Record<string, unknown>;
  json: string;
}

export interface JwtDecodificado {
  header: JwtPart;
  payload: JwtPart;
  firmaB64: string;
  avisos: string[];
  expirado: boolean | null;
}

function b64urlDecode(s: string): string {
  const pad = s.length % 4 === 0 ? s : s + "=".repeat(4 - (s.length % 4));
  const bin = atob(pad.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

function parsePart(part: string, avisos: string[]): JwtPart | null {
  try {
    const json = b64urlDecode(part);
    return { raw: JSON.parse(json), json: JSON.stringify(JSON.parse(json), null, 2) };
  } catch {
    avisos.push("Segmento ilegible (no es JSON válido)");
    return null;
  }
}

const ALGOS_DEBILES = ["none", "HS1", "HS256?"];

export function decodificarJwt(token: string, ahora: number = Date.now()): JwtDecodificado | null {
  const partes = token.trim().replace(/^Bearer\s+/i, "").split(".");
  if (partes.length < 2) return null;
  const avisos: string[] = [];
  const header = parsePart(partes[0], avisos);
  const payload = parsePart(partes[1], avisos);
  if (!header || !payload) return null;

  const alg = String(header.raw.alg ?? "?");
  if (alg === "none") avisos.push("alg=none: sin firma, cualquiera puede falsificarlo");
  else if (ALGOS_DEBILES.some((a) => alg.startsWith(a)))
    avisos.push(`Algoritmo dudoso: ${alg}`);
  if (String(header.raw.typ ?? "").toUpperCase() !== "JWT" && header.raw.typ)
    avisos.push(`typ inusual: ${header.raw.typ}`);

  const exp = payload.raw.exp;
  const expMs = typeof exp === "number" ? exp * 1000 : null;
  const expirado = expMs === null ? null : ahora > expMs;
  if (expirado) avisos.push("Token EXPIRADO");

  return {
    header,
    payload,
    firmaB64: partes[2] ?? "(sin firma)",
    avisos,
    expirado,
  };
}

/** Convierte claims de tiempo a ISO legible. */
export function claimTiempo(v: unknown): string | null {
  if (typeof v !== "number") return null;
  try {
    return new Date(v * 1000).toISOString();
  } catch {
    return null;
  }
}
