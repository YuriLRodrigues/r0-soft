'use client'

import { R0Wordmark } from '@/components/ui/r0-brand'
import { cn } from '@/lib/utils'

import { useR0Logo } from './use-r0-logo'

type R0LogoProps = {
  className?: string
  /** Redesenha a barra de "r0/soft" a cada seção que chega ao meio da tela (a logo do topo). */
  followSections?: boolean
}

/**
 * A logo viva da R0 Soft: a marca escrita (`R0Wordmark`), com a barra entre "r0" e "soft" que se desenha ao abrir, ao
 * passar o ponteiro e, no topo, a cada seção (`use-r0-logo.ts`).
 */
export const R0Logo = ({ className, followSections }: R0LogoProps) => {
  const { logoRef, onPointerEnter } = useR0Logo({ followSections })

  return (
    <span
      ref={logoRef}
      onPointerEnter={onPointerEnter}
      className={cn('inline-flex items-center text-foreground', className)}
    >
      <R0Wordmark className="h-6" />
    </span>
  )
}
