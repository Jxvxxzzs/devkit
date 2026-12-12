<script lang="ts">
  import { diffLineas, estadisticasDiff } from "#lib/tools/diff";

  let a = $state("");
  let b = $state("");

  const lineas = $derived(diffLineas(a, b));
  const stats = $derived(estadisticasDiff(lineas));
  const sinCambios = $derived(a === b);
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

{#if a || b}
  <div class="row mt">
    <span class="chip ok">+{stats.agregadas} agregadas</span>
    <span class="chip bad">−{stats.quitadas} quitadas</span>
    {#if sinCambios}<span class="chip">idénticos</span>{/if}
  </div>

  <div class="card mt">
    <pre class="out mono">{#each lineas as l, i (i)}<span
      class={l.tipo === "mas" ? "diff-add" : l.tipo === "menos" ? "diff-del" : "diff-ctx"}>{l.tipo === "mas" ? "+" : l.tipo === "menos" ? "−" : " "}{l.texto}</span>
{/each}</pre>
  </div>
{/if}

<style>
  .dos { grid-template-columns: 1fr 1fr; }
  @media (max-width: 860px) { .dos { grid-template-columns: 1fr; } }
  .mt { margin-top: .8rem; }
</style>
