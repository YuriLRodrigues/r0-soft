import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { R0BrandSlash } from './r0-brand-slash'
import { R0_BRAND } from './r0-brand.paths'

/**
 * A marca escrita, "r0/soft", em contornos fixos da Geist Mono (`r0-brand.paths.ts`): as letras na cor do texto, a
 * barra na cor do projeto. A altura vem da classe (`h-6`, `h-8`…) e a largura acompanha. Decorativa: quem usa dá o
 * nome ao link (`aria-label`). O "soft" leva `data-brand-word`, para animar à parte.
 */
export const R0Wordmark = ({ className, ...props }: Omit<ComponentProps<'svg'>, 'viewBox' | 'children'>) => (
  <svg
    viewBox={R0_BRAND.viewBox}
    aria-hidden
    className={cn('h-6 w-auto shrink-0 overflow-visible', className)}
    {...props}
  >
    <path d={R0_BRAND.r} className="fill-current" />
    <path d={R0_BRAND.zero} className="fill-current" />
    <R0BrandSlash />
    <path data-brand-word d={R0_BRAND.soft} className="fill-current" />
  </svg>
)
