import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

/** Rótulo curto acima do título, em mono e caixa alta, com o ponto na cor do projeto. */
export const Eyebrow = ({ className, children, ...props }: ComponentProps<'p'>) => (
  <p className={cn('inline-flex items-center gap-2.5 eyebrow text-muted-foreground', className)} {...props}>
    <span aria-hidden className="size-1.5 rounded-full bg-primary" />
    {children}
  </p>
)
