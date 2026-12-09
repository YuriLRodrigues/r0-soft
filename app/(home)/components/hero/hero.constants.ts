/**
 * Tempos e tamanhos da abertura do hero (`use-hero-logo.ts`). A logo começa no meio da tela com o tamanho que cabe em
 * `maxViewportWidth` da largura e `maxViewportHeight` da altura; espera `holdSeconds` depois de formada e desce em
 * `landSeconds`. Se o metal não se formar até `safetySeconds`, desce assim mesmo.
 */
export const INTRO = {
  maxViewportWidth: 0.7,
  maxViewportHeight: 0.55,
  holdSeconds: 0.15,
  landSeconds: 0.95,
  safetySeconds: 3,
  /** Quanto a cortina leva para sair quando o script abre a página sozinho (igual ao `intro-curtain-out` do CSS). */
  settleSeconds: 1,
} as const

/** Posição (em % da caixa da logo) de cada etiqueta na órbita: em cima à esquerda, à direita e embaixo. */
export const ORBIT_POSITIONS = [
  'top-[13%] left-[1%]',
  'top-[47%] right-[-1%] max-sm:right-0',
  'bottom-[9%] left-[16%]',
] as const
