// URL: despiece completo y reconstrucción con parámetros ordenados.

export interface UrlPiezas {
  protocolo: string;
  host: string;
  puerto: string;
  ruta: string;
  params: [string, string][];
  hash: string;
  origen: string;
}

export function parsearUrl(url: string): UrlPiezas | null {
  try {
    const u = new URL(url.trim());
    return {
      protocolo: u.protocol.replace(":", ""),
      host: u.hostname,
      puerto: u.port,
      ruta: u.pathname,
      params: [...u.searchParams.entries()],
      hash: u.hash.replace("#", ""),
      origen: u.origin,
    };
  } catch {
    return null;
  }
}

export function construirUrl(
  protocolo: string,
  host: string,
  ruta: string,
  params: [string, string][],
  puerto?: string,
  hash?: string,
): string {
  const p = ruta.startsWith("/") ? ruta : `/${ruta}`;
  const u = new URL(`${protocolo}://${host}${puerto ? `:${puerto}` : ""}${p}`);
  for (const [k, v] of params) if (k) u.searchParams.append(k, v);
  if (hash) u.hash = hash.startsWith("#") ? hash : `#${hash}`;
  return u.toString();
}

/** Valores codificados para usar en query params. */
export function codificarParams(params: [string, string][]): string {
  const u = new URLSearchParams();
  for (const [k, v] of params) u.append(k, v);
  return u.toString();
}
