/** Altura (%) de cada barra do gráfico do painel de exemplo, de segunda a domingo. */
export const DASHBOARD_BARS = [44, 66, 52, 80, 94, 58, 28]

/**
 * Profundidade de cada camada da composição: quanto ela se desloca com a rolagem e com o ponteiro. A de trás anda
 * menos, a da frente mais.
 */
export const LAYER_DEPTH = {
  dashboard: 1,
  landing: 1.8,
  agenda: 2.6,
  toast: 3.4,
} as const
