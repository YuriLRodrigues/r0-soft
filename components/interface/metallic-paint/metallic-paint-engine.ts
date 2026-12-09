import { clamp, type Shape } from './metallic-paint-shape'
import { ENERGY, MAX_CANVAS_PIXELS, type MetallicPaintSettings } from './metallic-paint.constants'
import { FRAGMENT_SHADER, VERTEX_SHADER } from './metallic-paint.shaders'

/**
 * Motor do Metallic Paint, sem React: cria o programa WebGL2, recebe a forma pronta e desenha o metal. Adaptado do
 * Metallic Paint do React Bits (ver LICENSE-react-bits.md), com duas mudanças:
 *
 * - O metal não corre sozinho. Ele anda com a energia que o ponteiro e a rolagem somam, e a energia se apaga em
 *   poucos segundos; fora isso, só a entrada se move (ver docs/patterns/movimento.md, "Pausa").
 * - A entrada só começa quando a forma está pronta e à vista, e avisa ao terminar (`onRevealed`), para a abertura do
 *   hero saber a hora de abrir a página.
 *
 * O laço só roda enquanto algo se move, e para fora da tela e com a aba escondida. Com movimento reduzido, a forma
 * nasce inteira e parada.
 */
export type MetallicPaintEngine = {
  setShape: (shape: Shape | null) => void
  /** Relê os ajustes e as cores (troca de tema) e redesenha. */
  refresh: () => void
  destroy: () => void
}

type EngineOptions = {
  reduced: boolean
  onRevealed?: () => void
}

type Rgba = [number, number, number, number]

const UNIFORMS = [
  'u_image',
  'u_resolution',
  'u_time',
  'u_imageAspect',
  'u_scale',
  'u_rotation',
  'u_colorBack',
  'u_colorTint',
  'u_softness',
  'u_repetition',
  'u_shiftRed',
  'u_shiftBlue',
  'u_distortion',
  'u_contour',
  'u_angle',
  'u_tilt',
  'u_reveal',
  'u_light',
] as const

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type) as WebGLShader
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

/** Qualquer cor do CSS (hex, `oklch`, o nome de uma variável) em RGBA de 0 a 1, pelo próprio navegador. */
const toRgba = (element: Element, color: string): Rgba => {
  const value = color.startsWith('--') ? getComputedStyle(element).getPropertyValue(color).trim() : color
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!context || !value) return [1, 1, 1, 0]
  context.fillStyle = value
  context.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255, a / 255]
}

export const createMetallicPaintEngine = (
  container: HTMLElement,
  canvas: HTMLCanvasElement,
  getSettings: () => MetallicPaintSettings,
  { reduced, onRevealed }: EngineOptions,
): MetallicPaintEngine | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return null

  const program = gl.createProgram() as WebGLProgram
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  const uniforms = Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<
    (typeof UNIFORMS)[number],
    WebGLUniformLocation | null
  >
  gl.uniform1i(uniforms.u_image, 0)

  const vao = gl.createVertexArray()
  const buffer = gl.createBuffer()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const texture = gl.createTexture()
  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

  const state = {
    raf: 0,
    last: 0,
    time: 0,
    energy: 0,
    alive: true,
    visible: false,
    hasShape: false,
    imageAspect: 1,
    imageWidth: 1,
    imageHeight: 1,
    bounds: null as number[] | null,
    width: 0,
    height: 0,
    revealStart: -1,
    reveal: reduced ? 1 : 0,
    revealed: false,
    tiltX: 0,
    tiltY: 0,
    velocityX: 0,
    velocityY: 0,
    targetX: 0,
    targetY: 0,
    lastScroll: window.scrollY,
    tint: [1, 1, 1, 0] as Rgba,
    light: false,
  }

  const readColors = () => {
    const settings = getSettings()
    const tint = toRgba(container, settings.tint)
    state.tint = [tint[0], tint[1], tint[2], tint[3] * settings.tintStrength]
    state.light = !document.documentElement.classList.contains('dark')
  }

  const announce = () => {
    if (state.revealed) return
    state.revealed = true
    onRevealed?.()
  }

  const resize = () => {
    const rect = container.getBoundingClientRect()
    let ratio = Math.max(window.devicePixelRatio || 1, 2)
    const pixels = rect.width * rect.height * ratio * ratio
    if (pixels > MAX_CANVAS_PIXELS) ratio *= Math.sqrt(MAX_CANVAS_PIXELS / pixels)
    const width = Math.max(1, Math.round(rect.width * ratio))
    const height = Math.max(1, Math.round(rect.height * ratio))
    if (width === state.width && height === state.height) return
    state.width = width
    state.height = height
    canvas.width = width
    canvas.height = height
    gl.viewport(0, 0, width, height)
  }

  /** O retângulo do canvas onde a forma cabe (com a inclinação), para desenhar só ali. */
  const markBox = (settings: MetallicPaintSettings) => {
    const bounds = state.bounds
    if (!bounds || bounds[2] < bounds[0]) return null
    const aspect = state.imageAspect
    const boxHeight = Math.min(state.width / aspect, state.height) * settings.scale
    const turn = (settings.rotation * Math.PI) / 180
    const cos = Math.cos(turn)
    const sin = Math.sin(turn)
    let left = Infinity
    let right = -Infinity
    let bottom = Infinity
    let top = -Infinity
    for (let corner = 0; corner < 4; corner++) {
      const u = (corner & 1 ? bounds[2] + 1 : bounds[0]) / state.imageWidth
      const v = (corner & 2 ? bounds[3] + 1 : bounds[1]) / state.imageHeight
      const x = (u - 0.5) * aspect
      const y = 0.5 - v
      const px = (cos * x + sin * y) * boxHeight + state.width / 2
      const py = (cos * y - sin * x) * boxHeight + state.height / 2
      left = Math.min(left, px)
      right = Math.max(right, px)
      bottom = Math.min(bottom, py)
      top = Math.max(top, py)
    }
    const margin = 8 + (2 * boxHeight) / state.imageHeight
    const x0 = Math.max(0, Math.floor((left - margin) / 2) * 2)
    const y0 = Math.max(0, Math.floor((bottom - margin) / 2) * 2)
    const x1 = Math.min(state.width, Math.ceil((right + margin) / 2) * 2)
    const y1 = Math.min(state.height, Math.ceil((top + margin) / 2) * 2)
    return [x0, y0, Math.max(0, x1 - x0), Math.max(0, y1 - y0)]
  }

  const draw = () => {
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    if (!state.hasShape) return
    const settings = getSettings()
    const box = markBox(settings)
    if (!box || box[2] === 0 || box[3] === 0) return
    gl.useProgram(program)
    gl.uniform2f(uniforms.u_resolution, state.width, state.height)
    gl.uniform1f(uniforms.u_time, state.time)
    gl.uniform1f(uniforms.u_imageAspect, state.imageAspect)
    gl.uniform1f(uniforms.u_scale, Math.max(0.05, settings.scale))
    gl.uniform1f(uniforms.u_rotation, settings.rotation)
    gl.uniform4f(uniforms.u_colorBack, 0, 0, 0, 0)
    gl.uniform4f(uniforms.u_colorTint, ...state.tint)
    gl.uniform1f(uniforms.u_softness, clamp(settings.softness, 0, 1))
    gl.uniform1f(uniforms.u_repetition, clamp(settings.density, 0.5, 12))
    gl.uniform1f(uniforms.u_shiftRed, clamp(settings.dispersion, -1, 1))
    gl.uniform1f(uniforms.u_shiftBlue, clamp(settings.dispersion, -1, 1))
    gl.uniform1f(uniforms.u_distortion, clamp(settings.distortion, 0, 1))
    gl.uniform1f(uniforms.u_contour, clamp(settings.edgeBend, 0, 1))
    gl.uniform1f(uniforms.u_angle, settings.angle)
    gl.uniform2f(uniforms.u_tilt, state.tiltX, state.tiltY)
    gl.uniform1f(uniforms.u_reveal, state.reveal)
    gl.uniform1f(uniforms.u_light, state.light ? 1 : 0)
    gl.bindVertexArray(vao)
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(box[0], box[1], box[2], box[3])
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    gl.disable(gl.SCISSOR_TEST)
  }

  const frame = (now: number) => {
    state.raf = 0
    if (!state.alive) return
    const settings = getSettings()
    const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60
    state.last = now
    let busy = false

    if (state.hasShape && state.reveal < 1) {
      if (state.revealStart < 0) state.revealStart = now
      const progress = clamp((now - state.revealStart) / settings.revealMs, 0, 1)
      state.reveal = 1 - (1 - progress) ** 3
      state.time += dt * settings.speed * 2.4 * (1 - progress) ** 2
      busy = true
      if (progress === 1) announce()
    }

    if (state.energy > 0.002) {
      state.time += dt * settings.speed * state.energy
      state.energy *= Math.exp(-dt * ENERGY.decay)
      busy = true
    }

    // Mola da inclinação: passos pequenos para ficar estável em qualquer taxa de quadros.
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)))
    const h = dt / steps
    for (let i = 0; i < steps; i++) {
      state.velocityX += (60 * (state.targetX * settings.mouseTilt - state.tiltX) - 14 * state.velocityX) * h
      state.velocityY += (60 * (state.targetY * settings.mouseTilt - state.tiltY) - 14 * state.velocityY) * h
      state.tiltX += state.velocityX * h
      state.tiltY += state.velocityY * h
    }
    if (
      Math.abs(state.targetX * settings.mouseTilt - state.tiltX) > 0.0005 ||
      Math.abs(state.targetY * settings.mouseTilt - state.tiltY) > 0.0005 ||
      Math.abs(state.velocityX) + Math.abs(state.velocityY) > 0.0005
    ) {
      busy = true
    }

    draw()
    if (busy && state.visible && !document.hidden) state.raf = requestAnimationFrame(frame)
    else state.last = 0
  }

  const wake = () => {
    if (!state.raf && state.alive && state.visible && !document.hidden) state.raf = requestAnimationFrame(frame)
  }

  const addEnergy = (amount: number) => {
    state.energy = Math.min(ENERGY.max, state.energy + Math.min(ENERGY.burstCap, amount))
    wake()
  }

  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect()
    state.targetX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1.2, 1.2)
    state.targetY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1.2, 1.2)
    addEnergy(Math.hypot(event.movementX, event.movementY) * ENERGY.perPointerPixel)
  }

  const onPointerLeave = () => {
    state.targetX = 0
    state.targetY = 0
    wake()
  }

  const onScroll = () => {
    const delta = Math.abs(window.scrollY - state.lastScroll)
    state.lastScroll = window.scrollY
    addEnergy(delta * ENERGY.perScrollPixel)
  }

  const onVisibility = () => {
    if (!document.hidden) wake()
  }

  const onLost = (event: Event) => {
    event.preventDefault()
    state.alive = false
    cancelAnimationFrame(state.raf)
    announce()
  }

  const resizeObserver = new ResizeObserver(() => {
    resize()
    draw()
  })
  resizeObserver.observe(container)

  const visibility = new IntersectionObserver((entries) => {
    state.visible = entries.some((entry) => entry.isIntersecting)
    if (state.visible) wake()
  })
  visibility.observe(container)

  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (!reduced) {
    window.addEventListener('scroll', onScroll, { passive: true })
    if (finePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onPointerLeave)
    }
  }
  document.addEventListener('visibilitychange', onVisibility)
  canvas.addEventListener('webglcontextlost', onLost)

  readColors()
  resize()
  draw()

  return {
    setShape: (shape) => {
      gl.bindTexture(gl.TEXTURE_2D, texture)
      if (!shape) {
        state.hasShape = false
        draw()
        announce()
        return
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, shape.image)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      state.imageAspect = shape.image.width / shape.image.height
      state.imageWidth = shape.image.width
      state.imageHeight = shape.image.height
      state.bounds = shape.bounds
      state.hasShape = true
      draw()
      if (state.reveal >= 1) announce()
      wake()
    },
    refresh: () => {
      readColors()
      resize()
      draw()
      wake()
    },
    destroy: () => {
      state.alive = false
      cancelAnimationFrame(state.raf)
      resizeObserver.disconnect()
      visibility.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('webglcontextlost', onLost)
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(program)
    },
  }
}
