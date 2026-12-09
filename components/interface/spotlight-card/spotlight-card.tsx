'use client'

import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { useSpotlight } from './use-spotlight'

/**
 * Card com a luz lima que segue o ponteiro, por dentro e na borda. Inspirado no SpotlightCard do React Bits, refeito
 * com variáveis CSS. No toque e sem ponteiro, é o card de sempre.
 */
export const SpotlightCard = ({ className, children, ...props }: ComponentProps<'div'>) => {
  const handlers = useSpotlight()

  return (
    <div
      {...handlers}
      className={cn(
        'relative rounded-(--radius-card) spotlight transition-[translate,--spot-on] duration-(--duration-fast) ease-smooth-out hover:-translate-y-0.5',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
