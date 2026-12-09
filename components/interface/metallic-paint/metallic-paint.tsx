'use client'

import { cn } from '@/lib/utils'

import type { MetallicPaintSettings } from './metallic-paint.constants'
import { useMetallicPaint } from './use-metallic-paint'

type MetallicPaintProps = Partial<MetallicPaintSettings> & {
  /** A forma: SVG ou PNG com fundo transparente (o que tem cor vira metal). */
  src: string
  /** Chamado uma vez, quando a entrada termina (ou na hora, com movimento reduzido ou sem WebGL2). */
  onRevealed?: () => void
  className?: string
}

/**
 * Uma forma (a logo) em metal cromado, que inclina na direção do ponteiro e corre quando a página se mexe. Entra
 * "derramando" do miolo do traço até a borda. Decorativo: o canvas não recebe foco nem é lido pelo leitor de tela.
 * Adaptado do Metallic Paint do React Bits.
 */
export const MetallicPaint = ({ src, onRevealed, className, ...settings }: MetallicPaintProps) => {
  const { containerRef, canvasRef } = useMetallicPaint({ src, settings, onRevealed })

  return (
    <div ref={containerRef} aria-hidden className={cn('relative h-full w-full', className)}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block h-full w-full" />
    </div>
  )
}
