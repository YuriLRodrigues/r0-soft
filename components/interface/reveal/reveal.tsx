'use client'

import type { ComponentProps } from 'react'

import { useReveal } from './use-reveal'

/**
 * Envolve um trecho da página e revela, no scroll, o que estiver marcado com `data-reveal` (`up` ou `lines`). O
 * conteúdo desce pronto do servidor como `children`; sem JavaScript ou com movimento reduzido, nada fica escondido.
 */
export const Reveal = ({ children, ...props }: ComponentProps<'div'>) => {
  const { rootRef } = useReveal()

  return (
    <div ref={rootRef} {...props}>
      {children}
    </div>
  )
}
