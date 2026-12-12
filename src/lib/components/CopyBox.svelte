<script lang="ts">
  import { copiar } from "#lib/clipboard";

  let { texto = "", etiqueta = "" }: { texto?: string; etiqueta?: string } = $props();
  let copiado = $state(false);

  async function copiarAhora() {
    if (!texto) return;
    copiado = await copiar(texto);
    setTimeout(() => (copiado = false), 1500);
  }
</script>

{#if etiqueta}
  <span class="muted small">{etiqueta}</span>
{/if}
<div class="spread caja">
  <code class="out">{texto || "—"}</code>
  <button class="ghost" title="Copiar" aria-label="Copiar al portapapeles"
          onclick={() => void copiarAhora()}>{copiado ? "✓" : "📋"}</button>
</div>

<style>
  .caja { align-items: stretch; }
  .out { flex: 1; min-height: 1.4rem; }
  button { align-self: center; }
</style>
