/** O desenho da barra de "r0/soft" (`use-r0-logo.ts`): a primeira vez, ao passar o ponteiro e ao trocar de seção. */
export const LOGO_DRAW = {
  /** A barra escondida: o traço tem `pathLength` 1 e tracejado "1 2"; com o deslocamento um pouco além de 1, não aparece nada. */
  dash: '1 2',
  hidden: 1.01,
  firstDelay: 0.35,
  firstSeconds: 1.1,
  redrawSeconds: 0.75,
  /** O "soft" entra junto com o primeiro desenho, deslizando da esquerda (em unidades da fonte: 1000 por eme). */
  wordShift: -160,
} as const
