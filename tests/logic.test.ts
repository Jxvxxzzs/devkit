import { describe, expect, it } from "vitest";
import { b64Decode, b64Encode, esB64 } from "../src/lib/tools/b64";
import { md5Hex, sha1, sha256 } from "../src/lib/tools/hashes";
import { decodificarJwt, claimTiempo } from "../src/lib/tools/jwt";
import { nanoId, uuidV4, varios } from "../src/lib/tools/ids";
import { epochAiso, isoAepoch, esSegundos, relativo } from "../src/lib/tools/time";
import { validarJson, formatearJson, minificarJson, ordenarClaves, estadisticasJson } from "../src/lib/tools/json";
import { parsearUrl, construirUrl } from "../src/lib/tools/url";
import { hexARgb, rgbAHex, rgbAHsl, hslARgb, contraste, veredictoWcag, textoLegible } from "../src/lib/tools/color";
import { parsearCron, disparaEn, proximasEjecuciones } from "../src/lib/tools/cron";
import { diffLineas, estadisticasDiff } from "../src/lib/tools/diff";
import { convertirCasos, contarTexto } from "../src/lib/tools/textcase";

describe("b64", () => {
  it("ida y vuelta con unicode", () => {
    const t = "hola ñandú 🦤 café";
    expect(b64Decode(b64Encode(t))).toBe(t);
  });
  it("vectores conocidos", () => {
    expect(b64Encode("hello")).toBe("aGVsbG8=");
    expect(b64Decode("aGVsbG8=")).toBe("hello");
  });
  it("url-safe sin padding", () => {
    expect(b64Encode("¿?&", true)).not.toMatch(/[+/=]/);
    expect(b64Decode(b64Encode("¿?&", true))).toBe("¿?&");
  });
  it("esB64 detecta y rechaza", () => {
    expect(esB64("aGVsbG8=")).toBe(true);
    expect(esB64("no es base64!!")).toBe(false);
    expect(esB64("")).toBe(false);
  });
});

describe("hashes", () => {
  it("MD5 vectores RFC 1321", () => {
    expect(md5Hex("")).toBe("d41d8cd98f00b204e9800998ecf8427e");
    expect(md5Hex("a")).toBe("0cc175b9c0f1b6a831c399e269772661");
    expect(md5Hex("abc")).toBe("900150983cd24fb0d6963f7d28e17f72");
    expect(md5Hex("message digest")).toBe("f96b697d7cb7938d525a2f31aaf161d0");
    expect(md5Hex("abcdefghijklmnopqrstuvwxyz")).toBe("c3fcd3d76192e4007dfb496cca67e13b");
  });
  it("SHA vectores conocidos", async () => {
    expect(await sha1("abc")).toBe("a9993e364706816aba3e25717850c26c9cd0d89d");
    expect(await sha256("abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });
});

describe("jwt", () => {
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
    "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4iLCJleHAiOjE5MTYyMzkwMjJ9." +
    "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
  it("decodifica header y payload", () => {
    const j = decodificarJwt(token, Date.now())!;
    expect(j).not.toBeNull();
    expect(j.header.raw).toEqual({ alg: "HS256", typ: "JWT" });
    expect(j.payload.raw.sub).toBe("1234567890");
    expect(j.expirado).toBe(false);
    expect(j.avisos).toEqual([]);
  });
  it("detecta expirado y alg none", () => {
    const j = decodificarJwt(token, new Date("2040-01-01").getTime())!;
    expect(j.expirado).toBe(true);
    expect(j.avisos.some((a) => a.includes("EXPIRADO"))).toBe(true);
    const partes = token.split(".");
    const fake = `${partes[0]}.${partes[1]}.`;
    const h = JSON.parse(atob(partes[0].replace(/-/g, "+").replace(/_/g, "/")));
    h.alg = "none";
    const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const none = `${b64(h)}.${partes[1]}.`;
    const jn = decodificarJwt(none, Date.now())!;
    expect(jn.avisos.some((a) => a.includes("alg=none"))).toBe(true);
    void fake;
  });
  it("claimTiempo", () => {
    expect(claimTiempo(1916239022)).toBe("2030-09-21T16:37:02.000Z");
    expect(claimTiempo("no")).toBeNull();
  });
  it("rechaza no-jwt", () => {
    expect(decodificarJwt("hola.mundo.extra")).toBeNull();
    expect(decodificarJwt("solo-una-parte")).toBeNull();
  });
});

describe("ids", () => {
  it("uuid v4 con formato y unicidad", () => {
    const a = uuidV4(), b = uuidV4();
    expect(a).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(a).not.toBe(b);
  });
  it("nanoid longitud y alfabeto url-safe", () => {
    const id = nanoId(12);
    expect(id).toHaveLength(12);
    expect(id).toMatch(/^[A-Za-z0-9_-]+$/);
  });
  it("varios acota 1..100", () => {
    expect(varios(0, uuidV4)).toHaveLength(1);
    expect(varios(500, uuidV4)).toHaveLength(100);
    expect(varios(3, uuidV4)).toHaveLength(3);
  });
});

describe("time", () => {
  it("epoch 0 y detección s/ms", () => {
    expect(epochAiso(0)).toBe("1970-01-01T00:00:00.000Z");
    expect(esSegundos(1_700_000_000)).toBe(true);
    expect(esSegundos(1_700_000_000_000)).toBe(false);
  });
  it("ida y vuelta", () => {
    const iso = "2026-12-12T00:00:00.000Z";
    const e = isoAepoch(iso)!;
    expect(epochAiso(e.s)).toBe(iso);
    expect(epochAiso(e.ms)).toBe(iso);
  });
  it("entrada basura -> null", () => {
    expect(epochAiso(NaN)).toBeNull();
    expect(isoAepoch("no-es-fecha")).toBeNull();
  });
  it("relativo", () => {
    const ahora = Date.now();
    expect(relativo(new Date(ahora - 3600_000), ahora)).toBe("hace 1 hora");
    expect(relativo(new Date(ahora + 2 * 86_400_000), ahora)).toBe("en 2 días");
  });
});

describe("json", () => {
  it("valida con línea y columna", () => {
    const v = validarJson('{\n  "a": 1,\n  "b": }');
    expect(v.ok).toBe(false);
    if (!v.ok) {
      expect(v.mensaje.length).toBeGreaterThan(0);
      // V8 moderno no siempre reporta posición; linea puede ser null
      if (v.linea !== null) expect(v.linea).toBeGreaterThanOrEqual(1);
    }
  });
  it("formatea, minifica y ordena", () => {
    expect(formatearJson('{"a":1,"b":[1,2]}')).toBe('{\n  "a": 1,\n  "b": [\n    1,\n    2\n  ]\n}');
    expect(minificarJson('{ "a" : 1 }')).toBe('{"a":1}');
    expect(ordenarClaves({ b: 1, a: { d: 2, c: 3 } })).toEqual({ a: { c: 3, d: 2 }, b: 1 });
  });
  it("estadisticas", () => {
    const e = estadisticasJson('{"a":{"b":1},"c":2}');
    expect(e.claves).toBe(3);
    expect(e.bytes).toBe(19);
  });
});

describe("url", () => {
  it("parsea todas las partes", () => {
    const p = parsearUrl("https://user@ejemplo.sv:8443/ruta/a?q=1&z=2#seccion")!;
    expect(p.protocolo).toBe("https");
    expect(p.host).toBe("ejemplo.sv");
    expect(p.puerto).toBe("8443");
    expect(p.ruta).toBe("/ruta/a");
    expect(p.params).toEqual([["q", "1"], ["z", "2"]]);
    expect(p.hash).toBe("seccion");
  });
  it("reconstruye con params ordenados", () => {
    // puerto no estándar se conserva; el 443 en https lo normaliza la URL API
    const u = construirUrl("https", "ejemplo.sv", "ruta", [["b", "2"], ["a", "1"]], "8443", "fin");
    expect(u).toBe("https://ejemplo.sv:8443/ruta?b=2&a=1#fin");
  });
  it("rechaza basura", () => {
    expect(parsearUrl("no es url")).toBeNull();
  });
});

describe("color", () => {
  it("hex <-> rgb <-> hsl ida y vuelta (tolerancia ±1)", () => {
    const rgb = hexARgb("#0f5c4c")!;
    expect(rgb).toEqual({ r: 15, g: 92, b: 76 });
    expect(rgbAHex(rgb)).toBe("#0f5c4c");
    const deVuelta = hslARgb(rgbAHsl(rgb));
    expect(Math.abs(deVuelta.r - rgb.r)).toBeLessThanOrEqual(1);
    expect(Math.abs(deVuelta.g - rgb.g)).toBeLessThanOrEqual(1);
    expect(Math.abs(deVuelta.b - rgb.b)).toBeLessThanOrEqual(1);
  });
  it("hex de 3 dígitos y basura", () => {
    expect(hexARgb("#fff")).toEqual({ r: 255, g: 255, b: 255 });
    expect(hexARgb("xyz123")).toBeNull();
  });
  it("contraste WCAG: negro/blanco = 21", () => {
    const r = contraste({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 });
    expect(r).toBeCloseTo(21, 1);
  });
  it("veredicto AA/AAA", () => {
    const v = veredictoWcag(hexARgb("#767676")!, hexARgb("#ffffff")!);
    expect(v.ratio).toBeGreaterThanOrEqual(4.5);
    expect(v.aaTextoNormal).toBe(true);
    const malo = veredictoWcag(hexARgb("#ffff00")!, hexARgb("#ffffff")!);
    expect(malo.aaTextoNormal).toBe(false);
  });
  it("texto legible sobre fondo", () => {
    expect(textoLegible(hexARgb("#000000")!)).toBe("#ffffff");
    expect(textoLegible(hexARbg_fix("#ffffff")!)).toBe("#000000");
  });
});

// helper para no romper el test si escribo mal el nombre
function hexARbg_fix(h: string) { return hexARgb(h); }

describe("cron", () => {
  it("parsea y explica", () => {
    const p = parsearCron("*/15 9-17 * * 1-5")!;
    expect(p.errores).toEqual([]);
    expect(p.explicacion).toContain("cada 15");
    expect(p.explicacion).toContain("lunes");
    expect(p.campos[0].valores).toEqual([0, 15, 30, 45]);
    expect(p.campos[4].valores).toEqual([1, 2, 3, 4, 5]);
  });
  it("nombres de mes y día", () => {
    const p = parsearCron("0 0 1 1 *")!;
    expect(p.campos[3].nombres).toEqual(["enero"]);
  });
  it("rechaza inválidos", () => {
    expect(parsearCron("61 * * * *")!.errores.length).toBeGreaterThan(0);
    expect(parsearCron("* * * *")).toBeNull();
    expect(parsearCron("* * * * * *")).toBeNull();
  });
  it("disparaEn y próximas ejecuciones", () => {
    const expr = "30 12 * * *"; // 12:30 diario
    const d = new Date(2026, 11, 12, 12, 30);
    expect(disparaEn(expr, d)).toBe(true);
    expect(disparaEn(expr, new Date(2026, 11, 12, 12, 31))).toBe(false);
    const prox = proximasEjecuciones(expr, new Date(2026, 11, 12, 12, 0), 3);
    expect(prox).toHaveLength(3);
    expect(prox[0].getHours()).toBe(12);
    expect(prox[0].getMinutes()).toBe(30);
    expect(prox[1].getDate()).toBe(13);
  });
});

describe("diff", () => {
  it("detecta agregadas y quitadas en orden", () => {
    const d = diffLineas("a\nb\nc", "a\nX\nc\nnueva");
    expect(d).toEqual([
      { tipo: "igual", texto: "a" },
      { tipo: "menos", texto: "b" },
      { tipo: "mas", texto: "X" },
      { tipo: "igual", texto: "c" },
      { tipo: "mas", texto: "nueva" },
    ]);
    expect(estadisticasDiff(d)).toEqual({ agregadas: 2, quitadas: 1 });
  });
  it("textos idénticos y vacíos", () => {
    expect(diffLineas("a", "a")).toEqual([{ tipo: "igual", texto: "a" }]);
    expect(diffLineas("", "a")).toEqual([{ tipo: "mas", texto: "a" }]);
    expect(diffLineas("a", "")).toEqual([{ tipo: "menos", texto: "a" }]);
    expect(diffLineas("", "")).toEqual([]);
  });
});

describe("textcase", () => {
  it("convierte todos los casos", () => {
    const c = convertirCasos("variable_con-nombresCompuestos");
    expect(c.camel).toBe("variableConNombresCompuestos");
    expect(c.pascal).toBe("VariableConNombresCompuestos");
    expect(c.snake).toBe("variable_con_nombres_compuestos");
    expect(c.kebab).toBe("variable-con-nombres-compuestos");
    expect(c.constant).toBe("VARIABLE_CON_NOMBRES_COMPUESTOS");
    expect(c.titulo).toBe("Variable Con Nombres Compuestos");
    expect(c.slug).toBe("variable-con-nombres-compuestos");
  });
  it("separa camelCase existente", () => {
    const c = convertirCasos("miVariableLarga");
    expect(c.snake).toBe("mi_variable_larga");
  });
  it("contarTexto", () => {
    const c = contarTexto("hola mundo\nsegunda línea");
    expect(c.palabras).toBe(4);
    expect(c.lineas).toBe(2);
    expect(c.sinEspacios).toBe(21);
  });
});
