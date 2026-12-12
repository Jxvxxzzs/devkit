<script lang="ts">
  import CopyBox from "#lib/components/CopyBox.svelte";
  import { claimTiempo, decodificarJwt } from "#lib/tools/jwt";

  let token = $state("");

  const j = $derived(decodificarJwt(token, Date.now()));

  const TIEMPO: Record<string, string> = {
    exp: "expira", iat: "emitido", nbf: "no antes de", auth_time: "autenticado",
  };

  function humanizar(clave: string, valor: unknown): string | null {
    if (TIEMPO[clave] && claimTiempo(valor)) return `${TIEMPO[clave]}: ${claimTiempo(valor)}`;
    return null;
  }
</script>

<h1>🎫 JWT</h1>
<p class="muted small">
  Decodifica el token sin verificar firma (no hay secretos en esta app).
  Los avisos marcan algoritmos peligrosos y expiración.
</p>

<label for="jwt-in">Token</label>
<textarea id="jwt-in" bind:value={token} placeholder="eyJhbGciOi…"></textarea>

{#if j}
  {#if j.avisos.length > 0}
    <div class="grid mt">
      {#each j.avisos as a (a)}
        <div class="error-box">⚠ {a}</div>
      {/each}
    </div>
  {/if}

  <div class="grid dos mt">
    <div class="card">
      <h2>Header</h2>
      <pre class="out">{j.header.json}</pre>
    </div>
    <div class="card">
      <h2>Payload</h2>
      <pre class="out">{j.payload.json}</pre>
    </div>
  </div>

  {#if Object.keys(j.payload.raw).some((k) => TIEMPO[k])}
    <div class="card mt">
      <h2 class="small">Fechas</h2>
      {#each Object.entries(j.payload.raw) as [k, v] (k)}
        {#if humanizar(k, v)}
          <div class="spread small"><span class="mono">{k}</span><span>{humanizar(k, v)}</span></div>
        {/if}
      {/each}
    </div>
  {/if}

  <div class="mt">
    <CopyBox etiqueta="Firma (base64url)" texto={j.firmaB64} />
  </div>
{:else if token}
  <p class="muted mt">No parece un JWT (se esperan 2-3 segmentos separados por punto).</p>
{/if}

<style>
  .mt { margin-top: .8rem; }
  .dos { grid-template-columns: 1fr 1fr; }
  @media (max-width: 860px) { .dos { grid-template-columns: 1fr; } }
</style>
