/** Contas puras do DotGrid (testadas em `dot-grid.math.test.ts`). */

/** `#rgb` ou `#rrggbb` em canais de 0 a 1. Cor que não é hex vira branco. */
export const toRgb = (color: string): [number, number, number] => {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim())
  if (!match) return [1, 1, 1]
  const hex = match[1].length === 3 ? match[1].replace(/./g, (digit) => digit + digit) : match[1]
  return [0, 2, 4].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255) as [number, number, number]
}

/** Curva suave de 0 a 1 (derivadas zero nas pontas). Fora do intervalo, presa em 0 ou 1. */
export const smootherstep = (t: number) => {
  const x = Math.min(1, Math.max(0, t))
  return x * x * x * (x * (x * 6 - 15) + 10)
}

/** Passa um pouco do fim e volta (a entrada dos pontos). */
export const backOut = (t: number) => {
  const s = 1.9
  const x = t - 1
  return 1 + x * x * ((s + 1) * x + s)
}
