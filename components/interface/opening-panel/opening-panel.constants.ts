/**
 * A abertura R0 (`use-opening-panel.ts`). O painel começa como uma fresta inclinada, no ângulo da barra de
 * "r0/soft" (mais à direita em cima, mais à esquerda embaixo), e termina como o retângulo inteiro. Os pontos andam na
 * mesma ordem: em cima à esquerda, em cima à direita, embaixo à direita, embaixo à esquerda.
 */
export const OPENING = {
  closed: 'polygon(53% 0%, 58% 0%, 47% 100%, 42% 100%)',
  open: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  /** A abertura corre enquanto o topo do painel vai de `start` a `end` da tela: termina cobrindo a tela inteira. */
  start: 'top 92%',
  end: 'top top',
  scrub: 0.7,
  /** Quando o conteúdo começa a subir (uma vez só). */
  itemsStart: 'top 45%',
  itemsRise: 28,
  itemsSeconds: 0.9,
  itemsStagger: 0.08,
} as const
