/** Ajustes do Metallic Paint. Os padrões estão em `METALLIC_PAINT_DEFAULTS`; quem usa troca só o que precisa. */
export type MetallicPaintSettings = {
  /** Cor do reflexo: hex ou o nome de uma variável CSS (`--primary`), lida do próprio elemento a cada troca de tema. */
  tint: string
  /** Quanto o reflexo puxa para a cor (0 a 1). */
  tintStrength: number
  /** Quantas faixas de luz cabem na forma. */
  density: number
  softness: number
  /** Separação das cores na borda das faixas (o arco-íris do cromado). */
  dispersion: number
  distortion: number
  /** Quanto as faixas dobram ao chegar na borda da forma (o "volume"). */
  edgeBend: number
  /** Ângulo das faixas, em graus. */
  angle: number
  /** Quanto o metal corre por unidade de energia. A energia vem do ponteiro e da rolagem e se apaga sozinha. */
  speed: number
  /** Tamanho da forma dentro do canvas (1 encosta nas bordas). */
  scale: number
  rotation: number
  /** Quanto a forma inclina na direção do ponteiro. */
  mouseTilt: number
  /** Duração da entrada, em ms: o metal escorre do miolo do traço até a borda. */
  revealMs: number
}

export const METALLIC_PAINT_DEFAULTS: MetallicPaintSettings = {
  tint: '--primary',
  tintStrength: 0.55,
  density: 2,
  softness: 0.1,
  dispersion: 0.3,
  distortion: 0.07,
  edgeBend: 0.6,
  angle: 70,
  speed: 1,
  scale: 0.6,
  rotation: 0,
  mouseTilt: 0.5,
  revealMs: 1400,
}

/** Teto de pixels do canvas (largura × altura já com a densidade da tela), para não pesar em monitor grande. */
export const MAX_CANVAS_PIXELS = 2560 * 1600 * 2

/** A energia que o movimento soma (por pixel de ponteiro ou de rolagem) e quanto ela se apaga por segundo. */
export const ENERGY = { perPointerPixel: 1 / 420, perScrollPixel: 1 / 520, burstCap: 0.35, max: 1.2, decay: 1.8 }
