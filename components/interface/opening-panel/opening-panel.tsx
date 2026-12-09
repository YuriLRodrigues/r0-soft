'use client'

import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { useOpeningPanel } from './use-opening-panel'

/**
 * A abertura R0, identidade da R0 Soft para landing pages: o painel nasce como a barra de "r0/soft", uma fresta
 * inclinada, e se abre por inteiro com o scroll; depois, o que tem `data-opening-item` sobe em sequência e o que tem
 * `data-opening-mark` gira até o lugar. O conteúdo desce pronto do servidor como `children`.
 */
export const OpeningPanel = ({ className, children, ...props }: ComponentProps<'div'>) => {
  const { panelRef } = useOpeningPanel()

  return (
    <div ref={panelRef} className={cn('relative isolate overflow-hidden', className)} {...props}>
      {children}
    </div>
  )
}
