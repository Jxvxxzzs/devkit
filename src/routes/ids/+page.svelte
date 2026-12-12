<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { nanoId, uuidV4, varios } from "#lib/tools/ids";

  let cuantos = $state(5);
  let modo = $state<"uuid" | "nano">("uuid");
  let lista = $state<string[]>([]);

  function generar() {
    lista = varios(cuantos, modo === "uuid" ? uuidV4 : () => nanoId(21));
  }

  const todo = $derived(lista.join("\n"));
</script>

<h1>🆔 UUID / NanoID</h1>
<p class="muted small">UUID v4 del generador criptográfico del sistema, o NanoID de 21 caracteres (URL-safe).</p>

<div class="row">
  <select bind:value={modo} style="width:auto">
    <option value="uuid">UUID v4</option>
    <option value="nano">NanoID</option>
  </select>
  <input type="number" min="1" max="100" bind:value={cuantos} style="width:90px" aria-label="Cantidad" />
  <button class="primary" onclick={generar}>Generar</button>
</div>

{#if lista.length > 0}
  <div class="card mt">
    <div class="spread">
      <span class="small muted">{lista.length} generados</span>
      <CopyBox texto={todo} />
    </div>
    <pre class="out">{todo}</pre>
  </div>
{/if}

<style>
  .mt { margin-top: .8rem; }
</style>
