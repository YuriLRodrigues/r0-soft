import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { R0_BRAND } from './r0-brand.paths'

/**
 * O símbolo da marca, "r0_": o começo do nome com o cursor na cor do projeto, como num terminal à espera do resto. É
 * o desenho do favicon e dos ícones, em miniatura (a legenda da abertura). Decorativo.
 */
export const R0Symbol = ({ className, ...props }: Omit<ComponentProps<'svg'>, 'viewBox' | 'children'>) => (
  <svg
    viewBox={R0_BRAND.symbol.viewBox}
    aria-hidden
    className={cn('h-6 w-auto shrink-0 overflow-visible', className)}
    {...props}
  >
    <path d={R0_BRAND.symbol.r0} className="fill-current" />
    <path d={R0_BRAND.symbol.cursor} className="fill-primary-ink" />
  </svg>
)
