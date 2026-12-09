'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'

import { createDotGridEngine, type DotGridEngine } from './dot-grid-engine'
import { DOT_GRID_DEFAULTS, type DotGridSettings } from './dot-grid.constants'

/**
 * Liga o motor do DotGrid ao canvas. Os ajustes ficam num ref (o motor lê a cada quadro, sem recriar nada); mudar o
 * tamanho do ponto ou o espaço refaz a grade, e trocar o tema (a classe do `<html>`) redesenha com as cores novas.
 */
export const useDotGrid = (overrides: Partial<DotGridSettings>) => {
  const reduced = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<DotGridEngine | null>(null)
  const settingsRef = useRef<DotGridSettings>({ ...DOT_GRID_DEFAULTS, ...overrides })
  const { dotSize, gap } = overrides

  useLayoutEffect(() => {
    settingsRef.current = { ...DOT_GRID_DEFAULTS, ...overrides }
    engineRef.current?.refresh()
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const engine = createDotGridEngine(canvas, () => settingsRef.current, reduced)
    engineRef.current = engine
    const themeObserver = new MutationObserver(() => engine?.refresh())
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      themeObserver.disconnect()
      engine?.destroy()
      engineRef.current = null
    }
  }, [reduced])

  useEffect(() => {
    engineRef.current?.rebuild()
  }, [dotSize, gap])

  return { canvasRef }
}
