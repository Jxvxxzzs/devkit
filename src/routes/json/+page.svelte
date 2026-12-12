<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { formatearJson, minificarJson, ordenarClaves, estadisticasJson, validarJson } from "#lib/tools/json";

  let texto = $state("");
  let sangria = $state<"2" | "4">("2");

  const v = $derived(texto ? validarJson(texto) : null);
  const bonito = $derived.by(() => {
    if (!v?.ok) return "";
    try { return formatearJson(texto, sangria === "2" ? 2 : 4); } catch { return ""; }
  });
  const mini = $derived.by(() => {
    if (!v?.ok) return "";
    try { return minificarJson(texto); } catch { return ""; }
  });
  const ordenado = $derived.by(() => {
    if (!v?.ok) return "";
    try { return formatearJson(JSON.stringify(ordenarClaves(v.valor)), sangria === "2" ? 2 : 4); }
    catch { return ""; }
  });
  const stats = $derived(texto ? estadisticasJson(texto) : null);
</script>

<h1>🧬 JSON</h1>
<div class="grid dos">
  <div>
    <label for="json-in">Entrada</label>
    <textarea id="json-in" bind:value={texto} style="min-height:14rem"
              placeholder="Pega tu JSON aquí"></textarea>
    {#if v}
      {#if v.ok}
        <p class="small"><span class="chip ok">JSON válido</span>
          {#if stats}<span class="muted"> · {stats.bytes} bytes · {stats.claves} claves · {stats.lineas} líneas</span>{/if}</p>
      {:else}
        <div class="error-box small">
          ✗ {v.mensaje}
          {#if v.linea !== null}<br />línea {v.linea}, columna {v.columna}{/if}
        </div>
      {/if}
    {/if}
  </div>
  <div class="grid">
    <div class="row">
      <span class="small muted">Sangría:</span>
      <select bind:value={sangria} style="width:auto"><option value="2">2</option><option value="4">4</option></select>
    </div>
    <CopyBox etiqueta="Formateado" texto={bonito} />
    <CopyBox etiqueta="Minificado" texto={mini} />
    <CopyBox etiqueta="Claves ordenadas" texto={ordenado} />
  </div>
</div>

<style>
  .dos { grid-template-columns: 1fr 1fr; align-items: start; }
  @media (max-width: 860px) { .dos { grid-template-columns: 1fr; } }
</style>
