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
    <a class="brand" href="/" aria-label="DevKit — inicio">
      <span class="logo">🧰</span>
      <div>
        <strong>DevKit</strong>
        <div class="pie">100 % offline</div>
      </div>
    </a>
    <nav aria-label="Herramientas">
      {#each secciones as s (s.href)}
        <a href={s.href} class:activo={activo(s.href)} aria-current={activo(s.href) ? "page" : undefined}>
          <span class="ico">{s.icon}</span> {s.label}
        </a>
      {/each}
    </nav>
    <div class="pie pie-bottom">Tus datos no salen de esta ventana.</div>
  </aside>

  <div class="content">
    <div class="mobile-bar">
      <div class="m-head">
        <span class="m-logo">🧰</span>
        <strong>DevKit</strong>
        <span class="m-tag">offline</span>
      </div>
      <div class="m-scroll">
        {#each secciones as s (s.href)}
          <a href={s.href} class:activo={activo(s.href)} aria-current={activo(s.href) ? "page" : undefined}>
            <span>{s.icon}</span>{s.label}
          </a>
        {/each}
      </div>
    </div>
    <main>{@render children()}</main>
  </div>
</div>

<style>
  .shell {
    display: grid;
    grid-template-columns: 240px 1fr;
    height: 100vh;
  }
  aside {
    background: var(--surface);
    border-right: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    padding: 1.1rem 0.8rem 1rem;
    overflow-y: auto;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.15rem 0.45rem;
    color: var(--ink);
    text-decoration: none;
  }
  .brand:hover { text-decoration: none; }
  .brand strong { font-family: var(--display); font-size: 1.18rem; letter-spacing: -0.02em; display: block; line-height: 1.15; }
  .logo {
    width: 44px; height: 44px;
    display: grid; place-items: center;
    font-size: 1.45rem; line-height: 1;
    border-radius: 15px;
    background: var(--brand-soft);
    border: 1.5px solid rgba(91, 75, 216, 0.22);
  }
  nav { display: flex; flex-direction: column; gap: 0.18rem; flex: 1; }
  nav a {
    color: var(--ink);
    padding: 0.52rem 0.68rem;
    border-radius: 13px;
    display: flex; align-items: center; gap: 0.55rem;
    font-weight: 500; font-size: 0.92rem;
    transition: background 0.15s, color 0.15s;
  }
  nav a:hover { background: var(--surface-hover); text-decoration: none; }
  nav a.activo {
    background: var(--brand);
    color: var(--brand-ink);
    font-weight: 600;
    box-shadow: 0 2px 0 var(--brand-deep);
  }
  .ico { width: 1.35rem; display: inline-block; text-align: center; }
  .pie { font-size: 0.74rem; color: var(--ink-soft); padding: 0 0.45rem; }
  .pie-bottom { color: var(--muted); }

  .content {
    display: flex;
    flex-direction: column;
    min-width: 0;
    height: 100vh;
    overflow: hidden;
  }
  main {
    flex: 1;
    overflow-y: auto;
    padding: 1.5rem 1.8rem 2.8rem;
  }

  /* Barra superior móvil (oculta en escritorio) */
  .mobile-bar { display: none; }

  @media (max-width: 720px) {
    .shell { display: block; height: auto; min-height: 100vh; }
    aside { display: none; }
    .content { height: auto; overflow: visible; }
    main { overflow: visible; padding: 1rem 1rem 3rem; }
    .mobile-bar {
      display: block;
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(236, 235, 244, 0.94);
      backdrop-filter: blur(12px);
      margin: -1rem -1rem 1rem;
      padding: 0.8rem 1rem 0.55rem;
    }
    .m-head { display: flex; align-items: center; gap: 0.5rem; }
    .m-logo {
      width: 34px; height: 34px;
      display: grid; place-items: center;
      font-size: 1.15rem; line-height: 1;
      border-radius: 12px;
      background: var(--brand-soft);
      border: 1.5px solid rgba(91, 75, 216, 0.22);
    }
    .m-head strong { font-family: var(--display); font-size: 1.08rem; letter-spacing: -0.02em; }
    .m-tag {
      font-size: 0.62rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.09em;
      color: var(--brand); background: var(--brand-soft);
      padding: 0.16rem 0.45rem; border-radius: 8px;
    }
    .m-scroll {
      display: flex; gap: 0.4rem;
      overflow-x: auto; scrollbar-width: none;
      margin-top: 0.65rem; padding-bottom: 0.15rem;
    }
    .m-scroll::-webkit-scrollbar { display: none; }
    .m-scroll a {
      flex-shrink: 0;
      display: inline-flex; align-items: center; gap: 0.3rem;
      padding: 0.4rem 0.65rem;
      border-radius: 12px;
      background: var(--surface);
      border: 1.5px solid var(--line);
      color: var(--ink-soft);
      font-size: 0.8rem; font-weight: 600;
      white-space: nowrap;
      text-decoration: none;
    }
    .m-scroll a.activo {
      background: var(--brand);
      border-color: var(--brand);
      color: var(--brand-ink);
      box-shadow: 0 2px 0 var(--brand-deep);
    }
  }
</style>
