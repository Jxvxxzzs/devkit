<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { parsearUrl } from "#lib/tools/url";

  let url = $state("");
  const p = $derived(url ? parsearUrl(url) : null);
</script>

<h1>🔗 URL</h1>
<p class="muted small">Despiece completo: protocolo, host, puerto, ruta, parámetros y fragmento.</p>

<label for="url-in">URL</label>
<input id="url-in" bind:value={url} placeholder="https://ejemplo.sv/ruta?pagina=2#ancla" />

{#if url && !p}
  <p class="error-box mt">No es una URL absoluta válida (prueba con https:// al inicio).</p>
{/if}

{#if p}
  <div class="card mt">
    <table>
      <tbody>
        <tr><td class="muted">protocolo</td><td class="mono">{p.protocolo}</td></tr>
        <tr><td class="muted">host</td><td class="mono">{p.host}</td></tr>
        <tr><td class="muted">puerto</td><td class="mono">{p.puerto || "(por defecto)"}</td></tr>
        <tr><td class="muted">ruta</td><td class="mono">{p.ruta}</td></tr>
        <tr><td class="muted">fragmento</td><td class="mono">{p.hash || "—"}</td></tr>
      </tbody>
    </table>
  </div>

  <div class="card mt">
    <h2>Parámetros ({p.params.length})</h2>
    {#if p.params.length === 0}
      <p class="muted small">Sin parámetros.</p>
    {:else}
      <table>
        <thead><tr><th>Clave</th><th>Valor</th></tr></thead>
        <tbody>
          {#each p.params as [k, v], i (i)}
            <tr><td class="mono">{k}</td><td class="mono">{v}</td></tr>
          {/each}
        </tbody>
      </table>
    {/if}
  </div>
{/if}

<style>
  .mt { margin-top: .8rem; }
</style>
