'use client'

import Link from 'next/link'
import { useState } from 'react'

import { motion } from 'motion/react'

import { NAV_SECTION_IDS, sectionHref, type SectionId } from '@/config/navigation'
import { useActiveSection } from '@/hooks/use-active-section'

/** A mola do fundo e da bolinha: rápida para seguir o ponteiro, sem quicar. */
const GLIDE = { type: 'spring', stiffness: 420, damping: 38, mass: 0.7 } as const

type SiteHeaderNavProps = {
  ariaLabel: string
  labels: Record<SectionId, string>
}

/**
 * Links das seções no topo (telas largas). A bolinha de metal (`metal-dot`, as cores do 0) fica ao lado do link da
 * seção na tela e desliza de link em link conforme a página passa pelas seções (`aria-current`). Um fundo opaco, de
 * cantos pouco arredondados, fica no link sob o ponteiro (ou com o foco) e, sem ponteiro, no da seção. Cada um é um
 * elemento só indo de um link a outro (`layoutId` do Motion), que respeita o movimento reduzido sozinho.
 */
export const SiteHeaderNav = ({ ariaLabel, labels }: SiteHeaderNavProps) => {
  const active = useActiveSection(NAV_SECTION_IDS)
  const [pointed, setPointed] = useState<SectionId | null>(null)
  const highlighted = pointed ?? active

  return (
    <nav aria-label={ariaLabel} className="hidden lg:block">
      <ul className="flex items-center gap-0.5" onPointerLeave={() => setPointed(null)}>
        {NAV_SECTION_IDS.map((id) => (
          <li key={id} className="relative">
            {highlighted === id && (
              <motion.span
                layoutId="nav-surface"
                aria-hidden
                transition={GLIDE}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-x-0 inset-y-1.5 rounded-[0.625rem] border border-border bg-surface-2 shadow-[0_6px_18px_-10px] shadow-black/40"
              />
            )}
            {active === id && (
              <motion.span
                layoutId="nav-dot"
                aria-hidden
                transition={GLIDE}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute top-1/2 left-3 z-10 -mt-1.5 size-3 metal-dot"
              />
            )}
            <Link
              href={sectionHref(id)}
              aria-current={active === id ? 'location' : undefined}
              onPointerEnter={() => setPointed(id)}
              onFocus={() => setPointed(id)}
              onBlur={() => setPointed(null)}
              className="relative inline-flex min-h-11 items-center rounded-[0.625rem] pr-4 pl-8 text-[0.95rem] text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground aria-[current=location]:text-foreground"
            >
              {labels[id]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
