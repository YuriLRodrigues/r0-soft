/**
 * Ajustes do DotGrid. As cores aceitam hex (`#c8f135`) ou o nome de uma variável CSS (`--dot-base`), lida do
 * elemento a cada desenho: assim o fundo acompanha o tema sem o React re-renderizar.
 */
export type DotGridSettings = {
  dotSize: number
  gap: number
  baseColor: string
  activeColor: string
  /** Raio (px) em que o ponteiro empurra os pontos. */
  proximity: number
  strength: number
  bounce: number
  tension: number
  returnDuration: number
  shockRadius: number
  shockStrength: number
  swell: number
  stretch: number
  glow: number
  shape: 'circle' | 'square'
  /** 0 a 1: quanto os pontos somem nas bordas. */
  fade: number
  opacity: number
  intro: boolean
  mouseInteraction: boolean
  clickShock: boolean
  paused: boolean
  dpr?: number
}

export const DOT_GRID_DEFAULTS: DotGridSettings = {
  dotSize: 5,
  gap: 18,
  baseColor: '#3a3446',
  activeColor: '#ffffff',
  proximity: 140,
  strength: 1,
  bounce: 0.6,
  tension: 0.4,
  returnDuration: 0.8,
  shockRadius: 320,
  shockStrength: 5,
  swell: 0.8,
  stretch: 0.5,
  glow: 0.5,
  shape: 'circle',
  fade: 0,
  opacity: 1,
  intro: true,
  mouseInteraction: true,
  clickShock: true,
  paused: false,
}

export const UNIFORM_NAMES = [
  'uResolution',
  'uSize',
  'uSwell',
  'uStretch',
  'uGlow',
  'uBase',
  'uActive',
  'uOpacity',
  'uFade',
  'uShape',
] as const
