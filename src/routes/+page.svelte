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
  <span class="eyebrow">Caja de herramientas</span>
  <h1>DevKit</h1>
  <p class="lead">
    Once herramientas de todos los días para programadores — sin conexión,
    sin cuentas y sin que tus datos salgan de esta ventana.
  </p>
</div>

<div class="grid tarjetas">
  {#each herramientas as h (h.href)}
    <a class="card t" href={h.href}>
      <div class="spread">
        <div class="ico-chip">{h.icon}</div>
        <span class="arrow">↗</span>
      </div>
      <h2>{h.titulo}</h2>
      <p class="small">{h.desc}</p>
    </a>
  {/each}
</div>

<style>
  .hero { margin: 0 0 1.4rem; }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 0.4rem;
    font-size: 0.68rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--brand); background: var(--brand-soft);
    padding: 0.3rem 0.65rem; border-radius: 9px;
    margin-bottom: 0.75rem;
  }
  .hero h1 {
    font-size: clamp(2.1rem, 7vw, 2.8rem);
    line-height: 1;
    letter-spacing: -0.045em;
    margin: 0 0 0.55rem;
  }
  .lead { max-width: 56ch; margin: 0; font-size: 0.95rem; color: var(--ink-soft); }

  .tarjetas { grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); margin-top: 0.5rem; }
  .t {
    color: inherit; text-decoration: none;
    display: flex; flex-direction: column; gap: 0.55rem;
    padding: 1.05rem 1.1rem 1.1rem;
    transition: border-color 0.15s, transform 0.12s, box-shadow 0.15s;
  }
  .t:hover {
    border-color: var(--line-hover);
    transform: translateY(-3px);
    box-shadow: var(--shadow);
    text-decoration: none;
  }
  .t:active { transform: translateY(0) scale(0.99); }

  .ico-chip {
    width: 40px; height: 40px; border-radius: 13px;
    display: grid; place-items: center;
    font-size: 1.45rem; line-height: 1;
    background: var(--brand-soft);
    border: 1.5px solid transparent;
  }
  /* Variedad de acentos pastel por tarjeta */
  .t:nth-child(4n + 1) .ico-chip { background: #e4e0fb; }
  .t:nth-child(4n + 2) .ico-chip { background: #d9efe1; }
  .t:nth-child(4n + 3) .ico-chip { background: #ffe3cf; }
  .t:nth-child(4n + 4) .ico-chip { background: #f9edc4; }

  .arrow {
    width: 32px; height: 32px; border-radius: 11px;
    display: grid; place-items: center;
    background: var(--bg-soft); color: var(--ink-soft);
    font-size: 1rem;
    transition: background 0.15s, color 0.15s, transform 0.15s;
  }
  .t:hover .arrow { background: var(--brand); color: var(--brand-ink); transform: translate(1px, -1px); }

  h2 { font-size: 1.06rem; margin: 0.15rem 0 0; color: var(--ink); }
  .small { margin: 0; line-height: 1.45; }
</style>
