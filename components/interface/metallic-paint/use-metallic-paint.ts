'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'

import { createMetallicPaintEngine, type MetallicPaintEngine } from './metallic-paint-engine'
import { loadShape } from './metallic-paint-shape'
import { METALLIC_PAINT_DEFAULTS, type MetallicPaintSettings } from './metallic-paint.constants'

type UseMetallicPaintOptions = {
  src: string
  settings: Partial<MetallicPaintSettings>
  onRevealed?: () => void
}

/**
 * Liga o motor do Metallic Paint ao canvas e entrega a forma quando ela fica pronta. Os ajustes ficam num ref (o
 * motor lê a cada quadro); trocar o tema relê as cores. Sem WebGL2, avisa `onRevealed` na hora, para quem espera a
 * entrada (a abertura do hero) não ficar presa.
 */
export const useMetallicPaint = ({ src, settings, onRevealed }: UseMetallicPaintOptions) => {
  const reduced = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<MetallicPaintEngine | null>(null)
  const settingsRef = useRef<MetallicPaintSettings>({ ...METALLIC_PAINT_DEFAULTS, ...settings })
  const onRevealedRef = useRef(onRevealed)

  useLayoutEffect(() => {
    settingsRef.current = { ...METALLIC_PAINT_DEFAULTS, ...settings }
    onRevealedRef.current = onRevealed
  })

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return
    const revealed = () => onRevealedRef.current?.()
    const engine = createMetallicPaintEngine(container, canvas, () => settingsRef.current, {
      reduced,
      onRevealed: revealed,
    })
    if (!engine) {
      revealed()
      return
    }
    engineRef.current = engine
    let active = true
    void loadShape(src).then((shape) => {
      if (active) engine.setShape(shape)
    })
    const themeObserver = new MutationObserver(() => engine.refresh())
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      active = false
      themeObserver.disconnect()
      engine.destroy()
      engineRef.current = null
    }
  }, [src, reduced])

  return { containerRef, canvasRef }
}
