<script lang="ts">
  import "../app.css";
  import { page } from "$app/state";

  let { children } = $props();

  const secciones = [
    { href: "/", label: "Inicio", icon: "🏠" },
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

  const activo = (href: string): boolean => page.url.pathname === href;
</script>

<div class="shell">
  <aside>
    <div class="brand">
      <span class="logo">🧰</span>
      <div>
        <strong>DevKit</strong>
        <div class="small muted pie">100 % offline</div>
      </div>
    </div>
    <nav>
      <a href="/" class:activo={page.url.pathname === "/"} aria-current={page.url.pathname === "/" ? "page" : undefined}>
        <span class="ico">🏠</span> Inicio
      </a>
      {#each secciones as s (s.href)}
        {#if s.href !== "/"}
          <a href={s.href} class:activo={activo(s.href)} aria-current={activo(s.href) ? "page" : undefined}>
            <span class="ico">{s.icon}</span> {s.label}
          </a>
        {/if}
      {/each}
    </nav>
    <div class="small muted pie">Tus datos no salen de esta ventana.</div>
  </aside>
  <main>{@render children()}</main>
</div>

<nav class="bottom-nav" aria-label="Herramientas">
  {#each secciones as s (s.href)}
    <a href={s.href} class:activo={activo(s.href)} aria-current={activo(s.href) ? "page" : undefined}>
      <span class="ico">{s.icon}</span>
      <span class="lbl">{s.label}</span>
    </a>
  {/each}
</nav>

<style>
  .shell { display: grid; grid-template-columns: 230px 1fr; height: 100vh; }
  aside {
    background: var(--bg2);
    border-right: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    padding: 1rem 0.7rem;
    overflow-y: auto;
  }
  .brand { display: flex; align-items: center; gap: 0.55rem; padding: 0.1rem 0.4rem; }
  .logo { font-size: 1.5rem; }
  nav { display: flex; flex-direction: column; gap: 0.12rem; flex: 1; }
  nav a {
    color: var(--ink);
    padding: 0.45rem 0.65rem;
    border-radius: 10px;
    display: flex; align-items: center; gap: 0.5rem;
  }
  nav a:hover { background: var(--surface-hover); text-decoration: none; }
  nav a.activo { background: var(--brand-soft); color: var(--brand); font-weight: 600; }
  .ico { width: 1.35rem; display: inline-block; }
  .pie { padding: 0 0.4rem; font-size: 0.72rem; color: var(--muted); }
  main { overflow-y: auto; padding: 1.2rem 1.4rem 2.5rem; }

  /* Bottom nav (solo móvil) */
  .bottom-nav {
    position: fixed;
    left: 0; right: 0; bottom: 0;
    display: none;
    background: var(--bg2);
    border-top: 1px solid var(--line);
    padding-bottom: env(safe-area-inset-bottom);
    z-index: 6;
    box-shadow: var(--shadow-sm);
  }
  .bottom-nav a {
    flex: 1;
    border: none;
    background: transparent;
    padding: 0;
    min-height: 56px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
    color: var(--muted);
    font-size: 0.72rem;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s;
  }
  .bottom-nav a .ico { font-size: 1.35rem; line-height: 1; }
  .bottom-nav a.activo { color: var(--brand); }

  @media (max-width: 720px) {
    .shell { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
    aside { display: none; }
    main { padding: 1rem 1rem 3.5rem; }
    .bottom-nav { display: flex; }
  }
</style>