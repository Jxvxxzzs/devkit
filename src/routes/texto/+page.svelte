<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { contarTexto, convertirCasos } from "#lib/tools/textcase";

  let texto = $state("");
  const c = $derived(convertirCasos(texto));
  const n = $derived(contarTexto(texto));
</script>

<h1>🔠 Texto</h1>
<p class="muted small">Conversión de casos para nombres de variables, archivos y URLs.</p>

<label for="tx-in">Texto</label>
<input id="tx-in" bind:value={texto} placeholder="mi variable favorita" />

{#if texto}
  <div class="grid mt">
    <CopyBox etiqueta="camelCase" texto={c.camel} />
    <CopyBox etiqueta="PascalCase" texto={c.pascal} />
    <CopyBox etiqueta="snake_case" texto={c.snake} />
    <CopyBox etiqueta="kebab-case" texto={c.kebab} />
    <CopyBox etiqueta="CONSTANT_CASE" texto={c.constant} />
    <CopyBox etiqueta="Title Case" texto={c.titulo} />
    <CopyBox etiqueta="slug-url" texto={c.slug} />
  </div>

  <div class="card mt">
    <h2>Conteos</h2>
    <div class="row small">
      <span class="chip">{n.caracteres} caracteres</span>
      <span class="chip">{n.sinEspacios} sin espacios</span>
      <span class="chip">{n.palabras} palabras</span>
      <span class="chip">{n.lineas} líneas</span>
      <span class="chip">{n.bytes} bytes</span>
    </div>
  </div>
{/if}

<style>
  .mt { margin-top: .8rem; }
</style>
