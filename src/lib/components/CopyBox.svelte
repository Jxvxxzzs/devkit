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
  <span class="etiqueta">{etiqueta}</span>
{/if}
<div class="caja spread">
  <code class="out">{texto || "—"}</code>
  <button class="ghost copy" title="Copiar" aria-label="Copiar al portapapeles"
          onclick={() => void copiarAhora()}>{copiado ? "✓" : "📋"}</button>
</div>

<style>
  .etiqueta { font-size: 0.75rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 0.3rem; }
  .caja { align-items: center; gap: 0.5rem; }
  .out { flex: 1; min-height: 1.4rem; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  button.copy { align-self: center; min-width: 44px; padding: 0 0.7rem; font-size: 1rem; }
</style>