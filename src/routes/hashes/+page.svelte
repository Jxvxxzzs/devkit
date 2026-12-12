<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { HASHES } from "#lib/tools/hashes";

  let texto = $state("");
  let resultados = $state<Record<string, string>>({});

  const RIDICULAMENTE_LARGO = 100000;
  $effect(() => {
    const t = texto.slice(0, RIDICULAMENTE_LARGO);
    if (!t) { resultados = {}; return; }
    let cancelado = false;
    void Promise.all(
      HASHES.map(async (h) => [h.nombre, String(await h.fn(t))] as const),
    ).then((pares) => {
      if (cancelado) return;
      resultados = Object.fromEntries(pares);
    });
    return () => { cancelado = true; };
  });
</script>

<h1>#️⃣ Hashes</h1>
<p class="muted small">MD5 (para claves de caché, no para seguridad) y familia SHA. Cálculo local al instante.</p>

<label for="hash-in">Texto</label>
<textarea id="hash-in" bind:value={texto} placeholder="Texto a hashear…"></textarea>

<div class="grid mt">
  {#each HASHES as h (h.nombre)}
    <CopyBox etiqueta={h.nombre} texto={resultados[h.nombre] ?? ""} />
  {/each}
</div>

<style>
  .mt { margin-top: .8rem; }
</style>
