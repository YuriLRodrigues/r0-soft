'use client'

import { cn } from '@/lib/utils'

import type { DotGridSettings } from './dot-grid.constants'
import { useDotGrid } from './use-dot-grid'

type DotGridProps = Partial<DotGridSettings> & { className?: string }

/**
 * Fundo de pontos que reage ao ponteiro (empurra e acende) e ao clique (uma onda). Decorativo: o canvas não recebe
 * foco nem é lido pelo leitor de tela. Sem WebGL2, fica só o fundo da seção.
 */
export const DotGrid = ({ className, ...settings }: DotGridProps) => {
  const { canvasRef } = useDotGrid(settings)

  return (
    <div aria-hidden className={cn('relative h-full w-full', className)}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block h-full w-full" />
    </div>
  )
}
