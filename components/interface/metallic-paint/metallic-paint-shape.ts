/**
 * Preparo da forma do Metallic Paint: carrega a imagem (SVG ou PNG com fundo transparente), lê a máscara e resolve
 * uma equação de Poisson sobre ela, o que dá o relevo (mais alto no meio do traço, zero na borda). O resultado vai
 * para a textura: relevo no canal R, máscara no G. O trabalho pesado cede a vez ao navegador a cada lote
 * (`nextTask`), para não travar a página. Adaptado do Metallic Paint do React Bits (ver LICENSE-react-bits.md).
 */
export type Shape = { image: ImageData; bounds: number[] }

const WORKING_SIZE = 512
const MAX_SIDE = 2048
const STRIP_PIXELS = 1 << 18
const RELAX_BUDGET = 1 << 21

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(`Metallic Paint: a imagem ${src} não carregou`))
    image.src = src
  })

const isVector = async (src: string): Promise<boolean> => {
  if (/\.svg($|[?#])/i.test(src) || src.startsWith('data:image/svg+xml')) return true
  if (!src.startsWith('blob:')) return false
  try {
    const blob = await (await fetch(src)).blob()
    return blob.type === 'image/svg+xml'
  } catch {
    return false
  }
}

const drawImageSource = async (src: string): Promise<HTMLCanvasElement> => {
  const [image, vector] = await Promise.all([loadImage(src), isVector(src)])
  let width = image.naturalWidth || image.width || MAX_SIDE
  let height = image.naturalHeight || image.height || MAX_SIDE
  const longest = Math.max(width, height)
  const fit = vector ? MAX_SIDE / longest : clamp(1024 / longest, 1, MAX_SIDE / longest)
  width = Math.max(1, Math.round(width * fit))
  height = Math.max(1, Math.round(height * fit))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D
  ctx.drawImage(image, 0, 0, width, height)
  const data = ctx.getImageData(0, 0, width, height)
  let opaque = true
  for (let i = 3; i < data.data.length; i += 4) {
    if (data.data[i] < 250) {
      opaque = false
      break
    }
  }
  if (opaque) {
    for (let i = 0; i < data.data.length; i += 4) {
      const light = Math.min(data.data[i], data.data[i + 1], data.data[i + 2])
      data.data[i + 3] = Math.round(clamp((250 - light) / 30, 0, 1) * 255)
    }
    ctx.putImageData(data, 0, 0)
  }
  return canvas
}
const nextTask = () =>
  new Promise<void>((resolve) => {
    const channel = new MessageChannel()
    channel.port1.onmessage = () => {
      channel.port1.close()
      resolve()
    }
    channel.port2.postMessage(0)
  })

const preparePoisson = (mask: Uint8Array, width: number, height: number) => {
  const interior: number[] = []
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x
      if (!mask[i]) continue
      const boundary =
        x === 0 ||
        y === 0 ||
        x === width - 1 ||
        y === height - 1 ||
        !mask[i - 1] ||
        !mask[i + 1] ||
        !mask[i - width] ||
        !mask[i + width] ||
        !mask[i - width - 1] ||
        !mask[i - width + 1] ||
        !mask[i + width - 1] ||
        !mask[i + width + 1]
      if (!boundary) interior.push(i)
    }
  }
  const field = new Float32Array(width * height)
  const red: number[] = []
  const black: number[] = []
  interior.forEach((i) => (((i % width) + Math.floor(i / width)) % 2 === 0 ? red.push(i) : black.push(i)))
  const relax = (list: number[]) => {
    for (let k = 0; k < list.length; k++) {
      const i = list[k]
      const sum = field[i + 1] + field[i - 1] + field[i - width] + field[i + width]
      field[i] = 1.9 * ((0.01 + sum) / 4) - 0.9 * field[i]
    }
  }
  const peak = () => {
    let top = 0
    interior.forEach((i) => {
      if (field[i] > top) top = field[i]
    })
    return top || 1
  }
  return { field, red, black, relax, peak }
}

type Depth = {
  field: Float32Array
  peak: number
}

const solvePoisson = async (
  mask: Uint8Array,
  width: number,
  height: number,
  live: () => boolean,
): Promise<Depth | null> => {
  const { field, red, black, relax, peak } = preparePoisson(mask, width, height)
  await nextTask()
  if (!live()) return null
  const batch = clamp(Math.floor(RELAX_BUDGET / Math.max(1, red.length + black.length)), 1, 8)
  for (let iteration = 0; iteration < 40; iteration++) {
    relax(red)
    relax(black)
    if (iteration % batch === batch - 1 && iteration < 39) {
      await nextTask()
      if (!live()) return null
    }
  }
  return { field, peak: peak() }
}

type Work = {
  small: HTMLCanvasElement
  smallCtx: CanvasRenderingContext2D
  mask: Uint8Array
}

const readMask = (source: HTMLCanvasElement, workW: number, workH: number): Work => {
  const small = document.createElement('canvas')
  small.width = workW
  small.height = workH
  const smallCtx = small.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D
  smallCtx.drawImage(source, 0, 0, workW, workH)
  const smallData = smallCtx.getImageData(0, 0, workW, workH).data
  const mask = new Uint8Array(workW * workH)
  for (let i = 0; i < mask.length; i++) mask[i] = smallData[i * 4 + 3] > 0 ? 1 : 0
  return { small, smallCtx, mask }
}

const drawDepth = async (
  { small, smallCtx, mask }: Work,
  { field, peak }: Depth,
  workW: number,
  workH: number,
  width: number,
  height: number,
  live: () => boolean,
): Promise<ImageData | null> => {
  const gradient = smallCtx.createImageData(workW, workH)
  for (let i = 0; i < mask.length; i++) {
    const p = i * 4
    const value = mask[i] ? 255 * (1 - field[i] / peak) : 255
    gradient.data[p] = value
    gradient.data[p + 1] = value
    gradient.data[p + 2] = value
    gradient.data[p + 3] = mask[i] ? 255 : 0
  }
  smallCtx.putImageData(gradient, 0, 0)

  const out = document.createElement('canvas')
  out.width = width
  out.height = height
  const outCtx = out.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D
  outCtx.imageSmoothingEnabled = true
  outCtx.imageSmoothingQuality = 'high'
  if (width <= workW || height <= workH) {
    outCtx.drawImage(small, 0, 0, workW, workH, 0, 0, width, height)
    return outCtx.getImageData(0, 0, width, height)
  }
  const image = outCtx.createImageData(width, height)
  const rows = Math.max(1, Math.floor(STRIP_PIXELS / width))
  for (let y = 0; y < height; y += rows) {
    const strip = Math.min(rows, height - y)
    outCtx.save()
    outCtx.beginPath()
    outCtx.rect(0, y, width, strip)
    outCtx.clip()
    outCtx.drawImage(small, 0, 0, workW, workH, 0, 0, width, height)
    outCtx.restore()
    image.data.set(outCtx.getImageData(0, y, width, strip).data, y * width * 4)
    if (y + strip < height) {
      await nextTask()
      if (!live()) return null
    }
  }
  return image
}

const packChannels = async (
  result: ImageData,
  source: HTMLCanvasElement,
  width: number,
  height: number,
  live: () => boolean,
): Promise<number[] | null> => {
  const original = (source.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D).getImageData(
    0,
    0,
    width,
    height,
  ).data
  const bounds = [width, height, -1, -1]
  const rows = Math.max(1, Math.floor(STRIP_PIXELS / width))
  for (let y = 0, i = 0; y < height; y++) {
    if (y && y % rows === 0) {
      await nextTask()
      if (!live()) return null
    }
    for (let x = 0; x < width; x++, i += 4) {
      const alpha = original[i + 3]
      if (alpha === 0) {
        result.data[i] = 255
        result.data[i + 1] = 0
      } else {
        result.data[i] = result.data[i + 3] === 0 ? 0 : result.data[i]
        result.data[i + 1] = alpha
        if (x < bounds[0]) bounds[0] = x
        if (x > bounds[2]) bounds[2] = x
        if (y < bounds[1]) bounds[1] = y
        bounds[3] = y
      }
      result.data[i + 2] = 255
      result.data[i + 3] = 255
    }
  }
  return bounds
}

const processShape = async (source: HTMLCanvasElement, live: () => boolean): Promise<Shape | null> => {
  await nextTask()
  if (!live()) return null
  const width = source.width
  const height = source.height
  const fit = WORKING_SIZE / Math.min(width, height)
  const workW = Math.max(2, Math.round(width * fit))
  const workH = Math.max(2, Math.round(height * fit))
  const work = readMask(source, workW, workH)
  await nextTask()
  if (!live()) return null
  const solved = await solvePoisson(work.mask, workW, workH, live)
  if (!solved) return null
  await nextTask()
  if (!live()) return null
  const image = await drawDepth(work, solved, workW, workH, width, height, live)
  if (!image) return null
  await nextTask()
  if (!live()) return null
  const bounds = await packChannels(image, source, width, height, live)
  if (!bounds) return null
  return { image, bounds }
}

/**
 * A forma pronta de cada imagem, guardada: o hero e o rodapé usam a mesma logo, e o preparo roda uma vez só. O preparo
 * guardado nunca é cancelado; quem desmontou só deixa de usar o resultado.
 */
const shapes = new Map<string, Promise<Shape | null>>()

export const loadShape = (src: string) => {
  const cached = shapes.get(src)
  if (cached) return cached
  const shape = drawImageSource(src)
    .then((canvas) => processShape(canvas, () => true))
    .catch(() => null)
  shapes.set(src, shape)
  return shape
}
