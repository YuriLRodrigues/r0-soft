import type { SectionId } from '@/config/navigation'

/**
 * Onde o 0 fica em cada seção (`section`): `x` e `y` em fração da tela, a partir do centro; `rotate` em graus; `glow`,
 * a força do brilho lima atrás dele (0 no hero, que tem o próprio). Só nas telas largas: abaixo de 1024px, ele fica no
 * hero (`usePageBackdrop`).
 */
export type BackdropStop = { section: SectionId; x: number; y: number; rotate: number; scale: number; glow: number }

/**
 * A viagem do 0, na ordem da página. Ele sai do lugar dele no hero (`data-zero-home`) e, a cada seção, troca de lado
 * (sempre oposto ao texto principal, atrás dos cards de vidro). No contato, entra no lima (`BACKDROP_DIVE`); depois,
 * pousa no rodapé, no lugar marcado com `data-backdrop-landing`.
 */
export const BACKDROP_STOPS: BackdropStop[] = [
  { section: 'solutions', x: 0.38, y: 0.2, rotate: -10, scale: 0.9, glow: 1 },
  { section: 'experience', x: -0.38, y: 0.16, rotate: 14, scale: 1, glow: 1 },
  { section: 'process', x: 0.37, y: 0.06, rotate: -18, scale: 0.86, glow: 1 },
  { section: 'about', x: -0.36, y: 0.16, rotate: 8, scale: 0.9, glow: 1 },
  // Meia volta a mais (174 = -6 + 180): ele entra no lima girando. O 0 fica igual depois de meia volta.
  { section: 'contact', x: 0.27, y: 0.04, rotate: 174, scale: 1.22, glow: 0.6 },
]

/**
 * Abaixo de 1024px (seções empilhadas, texto na largura toda), o 0 não viaja: depois do hero, fica parado na borda
 * direita, metade para fora, menor e mais apagado (`opacity`), com o brilho lima do lado oposto. É o mesmo fundo de
 * quando ele viajava, sem trocar a cada seção.
 * - `enter`: enquanto o fim da órbita do hero (`data-zero-home`) sobe de `from` a `to` (fração da altura da tela), o
 *   0 some no hero (primeira metade) e aparece na borda (segunda metade).
 * - `leave`: some enquanto o fim do contato sobe de `from` a `to`, antes do rodapé, que desenha o seu (`FooterMark`).
 */
export const NARROW_BACKDROP = {
  x: 0.47,
  y: 0.24,
  rotate: -10,
  scale: 0.62,
  glow: 0.6,
  opacity: 0.55,
  enter: { from: 0.35, to: 0 },
  leave: { from: 1, to: 0.65 },
} as const

/** As trocas entre seções: correm enquanto o topo da seção vai de `start` a `end` da tela. */
export const BACKDROP_TRIGGER = { start: 'top 85%', end: 'top 30%', scrub: 1.1 } as const

/**
 * A saída do hero, mais longa e com caminho próprio: começa quando as soluções aparecem embaixo e termina com elas a
 * um quarto do topo. O 0 segue o scroll com inércia (`smoothing`, a fração do caminho que falta andada a cada quadro a
 * 60 fps) e faz um arco: cada eixo com a sua curva, sobe um pouco no meio (`lift`, fração da altura da tela), cresce
 * (`grow`) e balança em 3D (`swingY` e `swingX`, em graus), voltando reto ao chegar.
 */
export const HERO_EXIT = {
  start: 'top bottom',
  end: 'top 25%',
  smoothing: 0.075,
  lift: 0.1,
  grow: 0.12,
  swingY: 34,
  swingX: -12,
  perspective: 1400,
} as const

/**
 * A entrada no contato: o 0 espera parado embaixo da foto do "Sobre" até o lima começar a abrir; em `front` (fração da
 * troca), o fundo passa para a frente do conteúdo (`zIndex`), longe da foto, e ele atravessa a tela até o lado direito
 * do painel, girando meia volta, cada eixo com a sua curva, e cresce com um pequeno passo além (`back.out`) ao chegar.
 */
export const BACKDROP_DIVE = { zIndex: 1, front: 0.27 } as const

/** O brilho do lado oposto: antes das soluções, apagado; depois, acompanha o 0 espelhado (fração do `x` dele). */
export const COUNTER_GLOW = { follow: 0.7 } as const

/** O tamanho do metal dentro da caixa do 0 (igual ao que a logo do hero tinha). */
export const ZERO_PAINT = { scale: 0.66, rotation: -8, revealMs: 1100 } as const

/**
 * A inclinação do 0 com o mouse em cima (como um card 3D): até `maxDegrees` para cada lado, um pouco maior
 * (`hoverScale`), seguindo o ponteiro em `seconds`. `hit` é a elipse do anel, em fração da caixa, que conta como "em
 * cima" (o metal não enche a caixa).
 */
export const ZERO_TILT = {
  maxDegrees: 18,
  hoverScale: 1.05,
  seconds: 0.7,
  perspective: 900,
  hit: { rx: 0.26, ry: 0.36 },
} as const
