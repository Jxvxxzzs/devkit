<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { epochAiso, esSegundos, isoAepoch, relativo } from "#lib/tools/time";

  let epoch = $state("");
  let iso = $state("");

  const epochNum = $derived(Number(epoch.replace(/[^\d-]/g, "")));
  const deEpoch = $derived(
    epoch && Number.isFinite(epochNum) ? epochAiso(epochNum) : null,
  );
  const relativoDeEpoch = $derived(
    deEpoch ? relativo(new Date(deEpoch)) : null,
  );
  const deIso = $derived(iso ? isoAepoch(iso) : null);

  function ahora() {
    epoch = String(Date.now());
    iso = new Date().toISOString();
  }
</script>

<h1>⏱️ Timestamps</h1>
<p class="muted small">Detecta automáticamente si el número está en segundos o milisegundos.</p>

<div class="card">
  <label for="t-epoch">Epoch (segundos o ms)</label>
  <div class="row">
    <input id="t-epoch" bind:value={epoch} placeholder="1770000000" />
    <button onclick={ahora}>Ahora</button>
  </div>
  {#if deEpoch}
    <div class="mt">
      <CopyBox etiqueta="ISO 8601" texto={deEpoch} />
      <p class="small muted">{relativoDeEpoch}</p>
    </div>
  {:else if epoch}
    <p class="muted small">Número fuera de rango.</p>
  {/if}
</div>

<div class="card mt">
  <label for="t-iso">Fecha ISO (o casi)</label>
  <input id="t-iso" bind:value={iso} placeholder="2026-12-12T18:00:00Z" />
  {#if deIso}
    <div class="mt">
      <CopyBox etiqueta="Epoch (segundos)" texto={String(deIso.s)} />
      <CopyBox etiqueta="Epoch (milisegundos)" texto={String(deIso.ms)} />
      <p class="small muted">{relativo(new Date(deIso.ms))}</p>
    </div>
  {:else if iso}
    <p class="muted small">No se pudo interpretar como fecha.</p>
  {/if}
</div>

<style>
  .mt { margin-top: .8rem; }
</style>
