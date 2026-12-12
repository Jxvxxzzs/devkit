<script lang="ts">
  const herramientas = [
    { href: "/base64", icon: "🔤", titulo: "Base64", desc: "Codifica y decodifica texto con Base64 estándar y URL-safe." },
    { href: "/hashes", icon: "#️⃣", titulo: "Hashes", desc: "MD5, SHA-1, SHA-256, SHA-384 y SHA-512 al instante." },
    { href: "/jwt", icon: "🎫", titulo: "JWT", desc: "Decodifica tokens: header, payload, fechas y avisos de seguridad." },
    { href: "/ids", icon: "🆔", titulo: "UUID / NanoID", desc: "Genera identificadores únicos en lote." },
    { href: "/tiempo", icon: "⏱️", titulo: "Timestamps", desc: "Epoch ↔ ISO, en segundos o milisegundos." },
    { href: "/json", icon: "🧬", titulo: "JSON", desc: "Valida (con línea del error), formatea, minifica y ordena claves." },
    { href: "/url", icon: "🔗", titulo: "URL", desc: "Despieza y reconstruye URLs con parámetros." },
    { href: "/color", icon: "🎨", titulo: "Colores WCAG", desc: "Hex/RGB/HSL y ratio de contraste AA/AAA." },
    { href: "/cron", icon: "⏰", titulo: "Cron", desc: "Expresa expresiones cron en español y mira las próximas ejecuciones." },
    { href: "/diff", icon: "🔀", titulo: "Diff", desc: "Compara dos textos línea por línea (LCS)." },
    { href: "/texto", icon: "🔠", titulo: "Texto", desc: "camelCase, snake_case, slug, constantes y conteos." },
  ];
</script>

<h1>🧰 DevKit</h1>
<p class="muted">
  Once herramientas de todos los días para programadores — sin conexión,
  sin cuentas y sin que tus datos salgan de esta ventana.
</p>

<div class="grid tarjetas">
  {#each herramientas as h (h.href)}
    <a class="card t" href={h.href}>
      <div class="spread">
        <h2>{h.icon} {h.titulo}</h2>
        <span class="flecha">→</span>
      </div>
      <p class="small muted">{h.desc}</p>
    </a>
  {/each}
</div>

<style>
  .tarjetas { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); margin-top: 1rem; }
  .t { color: inherit; text-decoration: none; transition: border-color .12s, transform .12s; }
  .t:hover { border-color: var(--brand); text-decoration: none; transform: translateY(-2px); }
  .flecha { color: var(--muted); }
  h2 { font-size: 1rem; margin: 0; }
</style>
