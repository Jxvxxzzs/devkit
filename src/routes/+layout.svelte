<script lang="ts">
  import "../app.css";
  import { page } from "$app/state";

  let { children } = $props();

  const herramientas = [
    { href: "/base64", label: "Base64", icon: "🔤" },
    { href: "/hashes", label: "Hashes", icon: "#️⃣" },
    { href: "/jwt", label: "JWT", icon: "🎫" },
    { href: "/ids", label: "UUID / NanoID", icon: "🆔" },
    { href: "/tiempo", label: "Timestamps", icon: "⏱️" },
    { href: "/json", label: "JSON", icon: "🧬" },
    { href: "/url", label: "URL", icon: "🔗" },
    { href: "/color", label: "Colores WCAG", icon: "🎨" },
    { href: "/cron", label: "Cron", icon: "⏰" },
    { href: "/diff", label: "Diff", icon: "🔀" },
    { href: "/texto", label: "Texto", icon: "🔠" },
  ];

  function activo(href: string): boolean {
    return page.url.pathname === href;
  }
</script>

<div class="shell">
  <aside>
    <div class="brand">
      <span class="logo">🧰</span>
      <div>
        <strong>DevKit</strong>
        <div class="small muted">100 % offline</div>
      </div>
    </div>
    <nav>
      <a href="/" class:activo={page.url.pathname === "/"}>🏠 Inicio</a>
      {#each herramientas as h (h.href)}
        <a href={h.href} class:activo={activo(h.href)}>
          <span class="ico">{h.icon}</span> {h.label}
        </a>
      {/each}
    </nav>
    <div class="small muted pie">Tus datos no salen de esta ventana.</div>
  </aside>
  <main>{@render children()}</main>
</div>

<style>
  .shell {
    display: grid;
    grid-template-columns: 220px 1fr;
    height: 100vh;
  }
  aside {
    background: var(--bg2);
    border-right: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: .8rem;
    padding: 1rem .7rem;
    overflow-y: auto;
  }
  .brand { display: flex; align-items: center; gap: .55rem; padding: .1rem .4rem; }
  .logo { font-size: 1.5rem; }
  nav { display: flex; flex-direction: column; gap: .12rem; flex: 1; }
  nav a {
    color: var(--ink);
    padding: .42rem .6rem;
    border-radius: 8px;
  }
  nav a:hover { background: var(--surface); text-decoration: none; }
  nav a.activo { background: rgba(79, 143, 247, .18); color: var(--brand); font-weight: 600; }
  .ico { width: 1.4rem; display: inline-block; }
  .pie { padding: 0 .4rem; }
  main { overflow-y: auto; padding: 1.2rem 1.4rem 2.5rem; }
  @media (max-width: 720px) {
    .shell { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
    aside { flex-direction: row; align-items: center; overflow-x: auto; padding: .4rem; }
    .brand, .pie { display: none; }
    nav { flex-direction: row; }
    nav a { white-space: nowrap; }
  }
</style>
