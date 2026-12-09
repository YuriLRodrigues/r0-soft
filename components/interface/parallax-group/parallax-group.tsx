'use client'

import type { ComponentProps } from 'react'

import { useParallaxGroup } from './use-parallax-group'

/**
 * Ilha cliente do parallax de imagem. O conteúdo chega pronto do servidor (`children`); aqui só se liga o movimento
 * nos `[data-parallax]` de dentro. Ver `use-parallax-group.ts`.
 */
export const ParallaxGroup = (props: Omit<ComponentProps<'div'>, 'ref'>) => {
  const { groupRef } = useParallaxGroup()

  return <div ref={groupRef} {...props} />
}
