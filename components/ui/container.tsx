import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

/** A largura do conteúdo do site (--container-max) e o respiro lateral. Nenhuma seção põe `max-w-*` por conta própria. */
export const Container = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={cn('mx-auto w-full max-w-(--container-max) px-(--container-pad)', className)} {...props} />
)
