'use client'

import type { ReactNode } from 'react'

import { enterOrder } from '@/lib/enter'

import { useHeroVisual } from './use-hero-visual'

/**
 * Palco da composição do hero. As camadas chegam prontas do servidor (`children`); aqui só o parallax. Decorativo: o
 * que as telas dizem já está no texto do hero.
 */
export const HeroVisual = ({ children }: { children: ReactNode }) => {
  const { visualRef } = useHeroVisual()

  return (
    <div
      ref={visualRef}
      aria-hidden
      className="relative mx-auto aspect-[3/4] w-full max-w-xl select-none sm:aspect-square lg:max-w-none"
      data-enter
      style={enterOrder(3)}
    >
      {children}
    </div>
  )
}
