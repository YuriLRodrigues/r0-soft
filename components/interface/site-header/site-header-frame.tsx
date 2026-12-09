'use client'

import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { useHeaderScrolled } from './use-header-scrolled'

/** A barra do topo: transparente sobre o hero, com vidro e borda depois que a página rola. */
export const SiteHeaderFrame = ({ children }: { children: ReactNode }) => {
  const scrolled = useHeaderScrolled()

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-(--duration-slow) ease-smooth-out',
        scrolled && 'border-b-border surface-glass',
      )}
    >
      {children}
    </header>
  )
}
