// Cron estándar de 5 campos: minuto hora dia-mes mes dia-semana.
// Soporta *, números, listas (1,5), rangos (1-5) y pasos (*/5, 1-30/2).

export interface CronCampo {
  nombre: string;
  valor: string;
  valores: number[]; // valores que dispara
  rango: [number, number];
  nombres?: string[]; // nombres legibles (meses/días)
}

export interface CronParseado {
  campos: CronCampo[];
  explicacion: string;
  errores: string[];
}

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
  "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

const LIMITES: [string, number, number, string[] | undefined][] = [
  ["minuto", 0, 59, undefined],
  ["hora", 0, 23, undefined],
  ["día del mes", 1, 31, undefined],
  ["mes", 1, 12, MESES],
  ["día de la semana", 0, 6, DIAS],
];

function expandir(expr: string, min: number, max: number): number[] | null {
  const out = new Set<number>();
  for (const parte of expr.split(",")) {
    const [rango, pasoTxt] = parte.split("/");
    const paso = pasoTxt === undefined ? 1 : Number(pasoTxt);
    if (!Number.isInteger(paso) || paso < 1) return null;
    let desde = min, hasta = max;
    if (rango !== "*") {
      const [a, b] = rango.split("-");
      desde = Number(a); hasta = b === undefined ? desde : Number(b);
      if (!Number.isInteger(desde) || !Number.isInteger(hasta)) return null;
      if (desde < min || hasta > max || desde > hasta) return null;
    }
    for (let v = desde; v <= hasta; v += paso) out.add(v);
  }
  return out.size ? [...out].sort((a, b) => a - b) : null;
}

/** Los 7 últimos son nombres de días (0 y 7 = domingo) */
function nombres(campo: number, valores: number[]): string[] | undefined {
  if (campo === 3) return valores.map((v) => MESES[v - 1]);
  if (campo === 4) return valores.map((v) => DIAS[v % 7]);
  return undefined;
}

export function parsearCron(expr: string): CronParseado | null {
  const partes = expr.trim().split(/\s+/);
  if (partes.length !== 5) return null;
  const errores: string[] = [];
  const campos: CronCampo[] = [];
  for (let i = 0; i < 5; i++) {
    const [nombre, min, max, noms] = LIMITES[i];
    const valores = expandir(partes[i], min, max);
    if (valores === null) {
      errores.push(`Campo "${nombre}": "${partes[i]}" no es válido`);
      campos.push({ nombre, valor: partes[i], valores: [], rango: [min, max] });
    } else {
      campos.push({ nombre, valor: partes[i], valores, rango: [min, max], nombres: nombres(i, valores) });
    }
  }
  if (errores.length) return { campos, explicacion: "", errores };

  const [min, hor, dom, mes, dow] = campos;
  const lista = (c: CronCampo, max: number): string => {
    if (c.valor === "*") return "cada";
    if (c.valor.startsWith("*/")) return `cada ${c.valor.slice(2)}`;
    if (c.valores.length === c.rango[1] - c.rango[0] + 1) return "cada";
    const noms = c.nombres;
    const items = c.valores.map((v, i) => (noms ? noms[i] : String(v)));
    return items.length <= 6 ? items.join(", ") : `${items.slice(0, 6).join(", ")}… (${c.valores.length} valores)`;
  };
  const explicacion =
    `Al ${lista(min, 60)} minuto(s) de ${lista(hor, 24)} hora(s), ` +
    `los días ${lista(dom, 31)} de ${lista(mes, 12)}, si es ${lista(dow, 7)}.`;

  return { campos, explicacion, errores: [] };
}

/** ¿Dispara este cron (ya parseado) en la fecha dada? (hora local) */
function disparaParseado(p: CronParseado, fecha: Date): boolean {
  const [min, hor, dom, mes, dow] = p.campos;
  return (
    min.valores.includes(fecha.getMinutes()) &&
    hor.valores.includes(fecha.getHours()) &&
    dom.valores.includes(fecha.getDate()) &&
    mes.valores.includes(fecha.getMonth() + 1) &&
    dow.valores.includes(fecha.getDay())
  );
}

/** ¿Dispara este cron en la fecha dada? (hora local) */
export function disparaEn(expr: string, fecha: Date): boolean {
  const p = parsearCron(expr);
  if (!p || p.errores.length) return false;
  return disparaParseado(p, fecha);
}

/**
 * Próximas N ejecuciones a partir de una fecha (hora local).
 * Parsea UNA sola vez y salta por día cuando la hora/minuto del cron
 * no puede coincidir (evita recorrer minuto a minuto expresiones raras).
 */
export function proximasEjecuciones(expr: string, desde: Date, n = 5): Date[] {
  const p = parsearCron(expr);
  if (!p || p.errores.length) return [];
  const [min, hor, dom, mes, dow] = p.campos;
  const out: Date[] = [];
  const d = new Date(desde);
  d.setSeconds(0, 0);
  d.setMinutes(d.getMinutes() + 1);
  const limite = desde.getTime() + 366 * 86_400_000; // un año
  while (out.length < n && d.getTime() < limite) {
    if (!mes.valores.includes(d.getMonth() + 1)) {
      // salta al día 1 del siguiente mes (nada de este mes dispara)
      d.setDate(1);
      d.setMonth(d.getMonth() + 1);
      d.setHours(0, 0, 0, 0);
      continue;
    }
    if (dow.valores.includes(d.getDay()) && dom.valores.includes(d.getDate()) &&
        hor.valores.includes(d.getHours()) && min.valores.includes(d.getMinutes())) {
      out.push(new Date(d));
    }
    d.setMinutes(d.getMinutes() + 1);
  }
  return out;
}
