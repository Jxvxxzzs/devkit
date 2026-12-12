<script lang="ts">
  import { parsearCron, proximasEjecuciones } from "#lib/tools/cron";

  let expr = $state("*/15 9-17 * * 1-5");

  const p = $derived(parsearCron(expr));
  const proximas = $derived.by(() => {
    if (!p || p.errores.length) return [];
    return proximasEjecuciones(expr, new Date(), 5);
  });

  const fmt = (d: Date) =>
    d.toLocaleString("es", { dateStyle: "medium", timeStyle: "short" });
</script>

<h1>⏰ Cron</h1>
<p class="muted small">
  Cinco campos: <code>minuto hora día-del-mes mes día-de-la-semana</code>.
  Soporta <code>*</code>, listas, rangos y pasos (<code>*/5</code>).
</p>

<label for="cron-in">Expresión</label>
<input id="cron-in" bind:value={expr} class="mono" placeholder="*/15 9-17 * * 1-5" />

{#if !p}
  <p class="error-box mt">Debe tener exactamente 5 campos.</p>
{:else if p.errores.length > 0}
  <div class="grid mt">
    {#each p.errores as e (e)}
      <div class="error-box">⚠ {e}</div>
    {/each}
  </div>
{:else}
  <div class="card mt">
    <h2>Qué significa</h2>
    <p>{p.explicacion}</p>
  </div>

  <div class="card mt">
    <h2>Campos</h2>
    <table>
      <thead><tr><th>Campo</th><th>Valor</th><th>Valores</th></tr></thead>
      <tbody>
        {#each p.campos as c (c.nombre)}
          <tr>
            <td>{c.nombre}</td>
            <td class="mono">{c.valor}</td>
            <td class="small">
              {#if c.valor === "*"}todos{:else}
                {c.nombres ? c.valores.map((v, i) => c.nombres![i]).join(", ") : c.valores.join(", ")}
              {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <div class="card mt">
    <h2>Próximas 5 ejecuciones</h2>
    {#if proximas.length === 0}
      <p class="muted small">Esta expresión no se dispara en el próximo año.</p>
    {:else}
      <table>
        <tbody>
          {#each proximas as d, i (i)}
            <tr><td class="mono">{fmt(d)}</td></tr>
          {/each}
        </tbody>
      </table>
      <p class="small muted">En la zona horaria de tu equipo.</p>
    {/if}
    <p class="small muted">
      Nota: si restringes día-del-mes y día-de-semana a la vez, aquí deben
      cumplirse ambos (algunos crons estándar usan "o" en ese caso).
    </p>
  </div>
{/if}

<style>
  .mt { margin-top: .8rem; }
</style>
