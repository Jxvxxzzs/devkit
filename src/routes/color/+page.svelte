<script lang="ts">
  import { copiar } from "#lib/clipboard";
  import { hexARgb, hslARgb, rgbAHex, rgbAHsl, textoLegible, veredictoWcag } from "#lib/tools/color";

  let hex1 = $state("#0f5c4c");
  let hex2 = $state("#ffffff");

  const rgb1 = $derived(hexARgb(hex1));
  const rgb2 = $derived(hexARgb(hex2));
  const hsl1 = $derived(rgb1 ? rgbAHsl(rgb1) : null);
  const v = $derived(rgb1 && rgb2 ? veredictoWcag(rgb1, rgb2) : null);

  const paleta = $derived.by(() => {
    if (!rgb1) return [];
    const hsl = rgbAHsl(rgb1);
    return [0, 30, 60, 180, 210, 240].map((dh) => {
      const h = (hsl.h + dh + 360) % 360;
      return rgbAHex(hslARgb({ h, s: hsl.s, l: hsl.l }));
    });
  });
</script>

<h1>🎨 Colores WCAG</h1>

<div class="grid dos">
  <div class="card">
    <label for="c1">Color de frente</label>
    <div class="row">
      <input type="color" bind:value={hex1} style="width:52px; padding:2px" aria-label="Frente" />
      <input id="c1" bind:value={hex1} class="mono" />
    </div>
    {#if rgb1}
      <p class="small mono muted">
        rgb({rgb1.r}, {rgb1.g}, {rgb1.b}) · hsl({hsl1!.h}, {hsl1!.s}%, {hsl1!.l}%)
      </p>
    {/if}

    <label for="c2">Color de fondo</label>
    <div class="row">
      <input type="color" bind:value={hex2} style="width:52px; padding:2px" aria-label="Fondo" />
      <input id="c2" bind:value={hex2} class="mono" />
    </div>
  </div>

  <div class="card">
    <h2>Contraste</h2>
    {#if v && rgb1 && rgb2}
      <div class="spread">
        <span class="grande">{v.ratio}:1</span>
        <span class="chip" class:ok={v.aaTextoNormal} class:bad={!v.aaTextoNormal}>
          {v.aaTextoNormal ? "AA ✓" : "AA ✗"}
        </span>
      </div>
      <ul class="small">
        <li>Texto normal AA (≥4.5): {v.aaTextoNormal ? "sí" : "no"}</li>
        <li>Texto grande AA (≥3): {v.aaTextoGrande ? "sí" : "no"}</li>
        <li>Texto normal AAA (≥7): {v.aaaTextoNormal ? "sí" : "no"}</li>
        <li>Texto grande AAA (≥4.5): {v.aaaTextoGrande ? "sí" : "no"}</li>
      </ul>
      <div class="muestra" style="background: {rgbAHex(rgb2)}; color: {rgbAHex(rgb1)}">
        Texto de ejemplo sobre el fondo elegido
      </div>
      <p class="small muted mt">Mejor texto sobre el fondo: <code>{textoLegible(rgb2)}</code></p>
    {:else}
      <p class="muted small">Escribe colores válidos (ej. #0f5c4c).</p>
    {/if}
  </div>
</div>

{#if paleta.length > 0}
  <div class="card mt">
    <h2>Paleta derivada (mismos tono/saturación)</h2>
    <div class="row">
      {#each paleta as c (c)}
        <button class="swatch" style="background: {c}" aria-label="Copiar {c}"
                onclick={() => void copiar(c)}>{c}</button>
      {/each}
    </div>
  </div>
{/if}

<style>
  .dos { grid-template-columns: 1fr 1fr; align-items: start; }
  @media (max-width: 860px) { .dos { grid-template-columns: 1fr; } }
  .grande { font-size: 1.7rem; font-weight: 700; }
  .muestra { border-radius: 8px; padding: .8rem; margin-top: .5rem; }
  .mt { margin-top: .5rem; }
  .swatch {
    min-width: 92px; height: 56px; border-radius: 8px;
    font-family: var(--mono); font-size: .72rem; color: #fff;
    text-shadow: 0 1px 2px rgba(0,0,0,.6);
  }
</style>
