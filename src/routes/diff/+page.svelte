<script lang="ts">
  import { diffLineas, estadisticasDiff } from "#lib/tools/diff";

  let a = $state("");
  let b = $state("");
  let forzar = $state(false);

  // Límites anti-congelación: la matriz LCS crece como (n+1)(m+1).
  const MAX_LINEAS = 5000;
  const MAX_RENDER = 2000;

  const lineasA = $derived(a ? a.split("\n").length : 0);
  const lineasB = $derived(b ? b.split("\n").length : 0);
  const excede = $derived(lineasA > MAX_LINEAS || lineasB > MAX_LINEAS);

  const lineas = $derived.by(() => {
    if (excede && !forzar) return [];
    return diffLineas(a, b);
  });
  const stats = $derived(estadisticasDiff(lineas));
  const sinCambios = $derived(!excede && a === b);
  const render = $derived(lineas.slice(0, MAX_RENDER));
</script>

<h1>🔀 Diff</h1>
<p class="muted small">Compara dos textos línea por línea (algoritmo LCS, cálculo local).</p>

<div class="grid dos">
  <div>
    <label for="d-a">Original</label>
    <textarea id="d-a" bind:value={a} style="min-height:12rem" placeholder="Texto original…"></textarea>
  </div>
  <div>
    <label for="d-b">Modificado</label>
    <textarea id="d-b" bind:value={b} style="min-height:12rem" placeholder="Texto modificado…"></textarea>
  </div>
</div>

{#if excede}
  <div class="error-box mt">
    Textos grandes ({lineasA} y {lineasB} líneas; límite recomendado {MAX_LINEAS}).
    El LCS puede consumir mucha memoria.
    <button class="small" onclick={() => (forzar = true)}>Comparar de todos modos</button>
  </div>
{/if}

{#if (a || b) && (!excede || forzar)}
  <div class="row mt">
    <span class="chip ok">+{stats.agregadas} agregadas</span>
    <span class="chip bad">−{stats.quitadas} quitadas</span>
    {#if sinCambios}<span class="chip">idénticos</span>{/if}
  </div>

  <div class="card mt">
    <pre class="out mono">{#each render as l, i (i)}<span
      class={l.tipo === "mas" ? "diff-add" : l.tipo === "menos" ? "diff-del" : "diff-ctx"}>{l.tipo === "mas" ? "+" : l.tipo === "menos" ? "−" : " "}{l.texto}</span>
{/each}{#if lineas.length > MAX_RENDER}
<span class="diff-ctx">… {lineas.length - MAX_RENDER} líneas más no mostradas</span>{/if}</pre>
  </div>
{/if}

<style>
  .dos { grid-template-columns: 1fr 1fr; }
  @media (max-width: 860px) { .dos { grid-template-columns: 1fr; } }
  .mt { margin-top: .8rem; }
</style>
