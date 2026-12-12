// JSON: validación con posición del error, formateo y minificado.

export interface JsonOk {
  ok: true;
  valor: unknown;
}
export interface JsonError {
  ok: false;
  mensaje: string;
  linea: number | null;
  columna: number | null;
}

export function validarJson(texto: string): JsonOk | JsonError {
  try {
    return { ok: true, valor: JSON.parse(texto) };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    let linea: number | null = null;
    let columna: number | null = null;
    const m = /position (\d+)/.exec(msg);
    if (m) {
      const pos = Number(m[1]);
      const antes = texto.slice(0, pos);
      linea = antes.split("\n").length;
      columna = pos - antes.lastIndexOf("\n");
    }
    return { ok: false, mensaje: msg, linea, columna };
  }
}

export function formatearJson(texto: string, sangria: 2 | 4 = 2): string {
  const v = validarJson(texto);
  if (!v.ok) throw new Error(v.mensaje);
  return JSON.stringify(v.valor, null, sangria);
}

export function minificarJson(texto: string): string {
  const v = validarJson(texto);
  if (!v.ok) throw new Error(v.mensaje);
  return JSON.stringify(v.valor);
}

/** Ordena claves alfabéticamente (recursivo) — útil para diffs de configs. */
export function ordenarClaves(valor: unknown): unknown {
  if (Array.isArray(valor)) return valor.map(ordenarClaves);
  if (valor && typeof valor === "object") {
    const obj = valor as Record<string, unknown>;
    return Object.fromEntries(
      Object.keys(obj).sort().map((k) => [k, ordenarClaves(obj[k])]),
    );
  }
  return valor;
}

export function estadisticasJson(texto: string): { bytes: number; lineas: number; claves: number } {
  const v = validarJson(texto);
  let claves = 0;
  const contar = (x: unknown): void => {
    if (Array.isArray(x)) x.forEach(contar);
    else if (x && typeof x === "object") {
      claves += Object.keys(x).length;
      Object.values(x).forEach(contar);
    }
  };
  if (v.ok) contar(v.valor);
  return { bytes: new TextEncoder().encode(texto).length, lineas: texto.split("\n").length, claves };
}
