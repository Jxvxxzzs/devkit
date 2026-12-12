# 🧰 DevKit

**La caja de herramientas que todo programador abre veinte veces al día —
en una sola app, en español y 100 % offline.**

Once herramientas de escritorio (Windows/Linux/Android) que procesan todo
localmente con la criptografía del sistema: nada sale de tu computadora,
no hay cuentas, no hay anuncios y no hay "subir tu código a la nube".

## Herramientas

| | Herramienta | Qué hace |
|---|---|---|
| 🔤 | **Base64** | Codifica/decodifica texto Unicode, modo URL-safe |
| #️⃣ | **Hashes** | MD5, SHA-1/256/384/512 (WebCrypto del sistema) |
| 🎫 | **JWT** | Decodifica header/payload, humaniza `exp`/`iat`, avisa `alg=none` y expiración |
| 🆔 | **UUID / NanoID** | Generación criptográfica en lote (1–100) |
| ⏱️ | **Timestamps** | Epoch ↔ ISO 8601, detecta segundos o milisegundos automáticamente |
| 🧬 | **JSON** | Valida (muestra el error), formatea, minifica, ordena claves |
| 🔗 | **URL** | Despiece completo: protocolo, host, puerto, ruta, params, fragmento |
| 🎨 | **Colores WCAG** | Hex/RGB/HSL + ratio de contraste con veredicto AA/AAA y paleta derivada |
| ⏰ | **Cron** | Explica expresiones cron en español y calcula las próximas 5 ejecuciones (nota: si restringes día-del-mes y día-de-semana a la vez, exige ambos) |
| 🔀 | **Diff** | Compara textos línea por línea (LCS) con estadísticas |
| 🔠 | **Texto** | camelCase, snake_case, kebab, CONSTANT, slug + conteos |

Todo con **copiado al portapapeles** a un clic.

## Por qué otra app más

Porque las alternativas son servicios web (tu código viaja), apps enormes
(en inglés, con telemetría) o extensions acopladas a un editor. DevKit es
un binario pequeño, en español, que funciona sin internet — ideal también
para equipos con red restringida.

## Instalación

Descarga el instalador desde
[Releases](https://github.com/Jxvxxzzs/devkit/releases):

- **Windows**: `DevKit_*_x64-setup.exe` o `.msi`
- **Linux**: `.deb` / `.AppImage` / `.rpm`
- **Android** (experimental): APK arm64 firmado con clave de demostración

## Desarrollo

Requisitos: [Rust](https://rustup.rs), Node 22+, requisitos de
[Tauri v2](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm test              # 37 pruebas de la lógica (vitest)
npm run check         # tipos + accesibilidad (svelte-check)
npm run tauri dev     # desarrollo
npm run tauri build   # instaladores
```

## Arquitectura

- **Lógica pura** en `src/lib/tools/*.ts` — funciones sin estado, probadas
  con [vitest](https://vitest.dev) (vectores RFC 1321 para MD5, casos límite
  de cron, fechas y contraste WCAG).
- **UI** en SvelteKit 3 + Svelte 5, tema oscuro, sin frameworks CSS.
- **Shell** Tauri v2: la ventana es solo un contenedor seguro; el backend
  Rust no expone ningún comando (todo el procesamiento es del frontend,
  aislado por la CSP sin orígenes remotos).

## Privacidad

No hay red. La CSP de la app prohíbe conexiones salientes y las
herramientas no guardan nada en disco (los estados viven solo en memoria
de la ventana). Tus tokens, JSONs y textos jamás salen de la PC.

## 🤖 Nota

Creado con asistencia de IA (OpenCode + GLM) como proyecto de código abierto.

## 📄 Licencia

[MIT](LICENSE)
