<script lang="ts">
  const herramientas = [
    { href: "/base64", icon: "🔤", titulo: "Base64", desc: "Codifica y decodifica texto con Base64 estándar y URL-safe." },
    { href: "/hashes", icon: "#️⃣", titulo: "Hashes", desc: "MD5, SHA-1, SHA-256, SHA-384 y SHA-512 al instante." },
    { href: "/jwt", icon: "🎫", titulo: "JWT", desc: "Decodifica tokens: header, payload, fechas y avisos de seguridad." },
    { href: "/ids", icon: "🆔", titulo: "UUID / NanoID", desc: "Genera identificadores únicos en lote." },
    { href: "/tiempo", icon: "⏱️", titulo: "Timestamps", desc: "Epoch ↔ ISO, en segundos o milisegundos." },
    { href: "/json", icon: "🧬", titulo: "JSON", desc: "Valida, formatea, minifica y ordena claves." },
    { href: "/url", icon: "🔗", titulo: "URL", desc: "Despieza y reconstruye URLs con parámetros." },
    { href: "/color", icon: "🎨", titulo: "Colores WCAG", desc: "Hex/RGB/HSL y ratio de contraste AA/AAA." },
    { href: "/cron", icon: "⏰", titulo: "Cron", desc: "Expresa expresiones cron en español y mira las próximas ejecuciones." },
    { href: "/diff", icon: "🔀", titulo: "Diff", desc: "Compara dos textos línea por línea (LCS)." },
    { href: "/texto", icon: "🔠", titulo: "Texto", desc: "camelCase, snake_case, slug, constantes y conteos." },
  ];
</script>

<div class="hero">
  <div>
    <h1>🧰 DevKit</h1>
    <p class="muted">Once herramientas de todos los días para programadores — sin conexión, sin cuentas y sin que tus datos salgan de esta ventana.</p>
  </div>
</div>

<div class="grid tarjetas">
  {#each herramientas as h (h.href)}
    <a class="card t" href={h.href}>
      <div class="spread">
        <div class="ico-chip" style="--c: var(--brand2);">{h.icon}</div>
        <span class="arrow">→</span>
      </div>
      <h2>{h.titulo}</h2>
      <p class="small muted">{h.desc}</p>
    </a>
  {/each}
</div>

<style>
  .hero { margin: 0 0 1.25rem; }
  .hero h1 { font-size: 1.35rem; margin-bottom: 0.25rem; }
  .hero p { margin: 0; }

  .tarjetas { grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); margin-top: 0.5rem; }
  .t {
    color: inherit; text-decoration: none;
    display: flex; flex-direction: column; gap: 0.6rem;
    padding: 1rem 1.1rem;
    transition: border-color 0.15s, transform 0.12s, background 0.15s;
    border: 1px solid var(--line);
    background: var(--surface);
    border-radius: var(--radius);
  }
  .t:hover { border-color: var(--line-hover); background: var(--surface-hover); transform: translateY(-2px); }
  .t:active { transform: scale(0.98); }
  .spread { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; }
  .ico-chip {
    width: 34px; height: 34px; border-radius: 10px;
    display: grid; place-items: center; font-size: 1.4rem; line-height: 1;
    background: var(--bg2); border: 1px solid var(--line);
  }
  .ico-chip[style] { color: var(--c); border-color: var(--c); background: rgba(163, 113, 247, 0.10); }
  .arrow { color: var(--muted); font-size: 1.1rem; }
  h2 { font-size: 1rem; margin: 0; color: var(--ink); }
  .small { margin-top: 0.25rem; }
</style>