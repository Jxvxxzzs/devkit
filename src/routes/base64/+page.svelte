<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { b64Decode, b64Encode, esB64 } from "#lib/tools/b64";

  let texto = $state("");
  let urlSafe = $state(false);

  const codificado = $derived(texto ? b64Encode(texto, urlSafe) : "");
  const decodificado = $derived(texto ? (esB64(texto) ? b64Decode(texto) : null) : "");
</script>

<h1>🔤 Base64</h1>
<p class="muted small">Codifica texto (Unicode seguro) o decodifica un Base64 existente.</p>

<label for="b64-in">Texto / Base64</label>
<textarea id="b64-in" bind:value={texto} placeholder="Escribe aquí…"></textarea>

<div class="grid mt">
  <CopyBox etiqueta="Codificado" texto={codificado} />
  {#if decodificado !== null}
    <CopyBox etiqueta="Decodificado" texto={decodificado} />
  {:else if texto}
    <p class="muted small">La entrada no parece Base64 válido (no se intenta decodificar).</p>
  {/if}
</div>

<div class="row mt">
  <label class="row small"><input type="checkbox" bind:checked={urlSafe} style="width:auto" /> URL-safe (sin + / =)</label>
</div>

<style>
  .mt { margin-top: .8rem; }
</style>
