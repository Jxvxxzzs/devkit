// Diff de texto por líneas (LCS clásico, salida estilo unified sin cabeceras).

export interface LineaDiff {
  tipo: "igual" | "mas" | "menos";
  texto: string;
}

/** LCS con matriz plana; para textos razonables (miles de líneas). */
export function diffLineas(a: string, b: string): LineaDiff[] {
  const A = a.length ? a.split("\n") : [];
  const B = b.length ? b.split("\n") : [];
  const n = A.length, m = B.length;

  // dp[i][j] = LCS de A[i:] y B[j:]
  const ancho = m + 1;
  const dp = new Uint32Array((n + 1) * ancho);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i * ancho + j] = A[i] === B[j]
        ? dp[(i + 1) * ancho + j + 1] + 1
        : Math.max(dp[(i + 1) * ancho + j], dp[i * ancho + j + 1]);
    }
  }

  const out: LineaDiff[] = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) { out.push({ tipo: "igual", texto: A[i] }); i++; j++; }
    else if (dp[(i + 1) * ancho + j] >= dp[i * ancho + j + 1]) {
      out.push({ tipo: "menos", texto: A[i] }); i++;
    } else {
      out.push({ tipo: "mas", texto: B[j] }); j++;
    }
  }
  while (i < n) { out.push({ tipo: "menos", texto: A[i] }); i++; }
  while (j < m) { out.push({ tipo: "mas", texto: B[j] }); j++; }
  return out;
}

export function estadisticasDiff(lineas: LineaDiff[]): { agregadas: number; quitadas: number } {
  return {
    agregadas: lineas.filter((l) => l.tipo === "mas").length,
    quitadas: lineas.filter((l) => l.tipo === "menos").length,
  };
}
