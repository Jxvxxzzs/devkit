// Conversión de timestamps: epoch (segundos/milisegundos) <-> ISO 8601.

export function ahoraMs(): number {
  return Date.now();
}

/** Detecta si un número parece segundos o milisegundos (heurística). */
export function esSegundos(n: number): boolean {
  // Epoch razonable: entre 2000 y 2286. En segundos ~1e9, en ms ~1e12.
  return Math.abs(n) < 10_000_000_000;
}

export function epochAiso(n: number): string | null {
  if (!Number.isFinite(n)) return null;
  const ms = esSegundos(n) ? n * 1000 : n;
  const d = new Date(ms);
  if (isNaN(d.getTime())) return null;
  return d.toISOString();
}

export function isoAepoch(iso: string): { s: number; ms: number } | null {
  const d = new Date(iso.trim());
  if (isNaN(d.getTime())) return null;
  return { s: Math.floor(d.getTime() / 1000), ms: d.getTime() };
}

/** "hace 2 horas" / "en 3 días" relativo a ahora. */
export function relativo(fecha: Date, ahora: number = Date.now()): string {
  const diff = fecha.getTime() - ahora;
  const abs = Math.abs(diff);
  const unidades: [number, string, string][] = [
    [1000, "segundo", "segundos"], [60_000, "minuto", "minutos"],
    [3_600_000, "hora", "horas"], [86_400_000, "día", "días"],
    [2_592_000_000, "mes", "meses"], [31_536_000_000, "año", "años"],
  ];
  let elegida = unidades[0];
  for (const u of unidades) if (abs >= u[0]) elegida = u;
  const n = Math.max(1, Math.round(abs / elegida[0]));
  const unidad = n === 1 ? elegida[1] : elegida[2];
  return diff < 0 ? `hace ${n} ${unidad}` : `en ${n} ${unidad}`;
}
