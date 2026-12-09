'use client'

import Link from 'next/link'

import { NAV_SECTION_IDS, sectionHref, type SectionId } from '@/config/navigation'
import { cn } from '@/lib/utils'

import { useActiveSection } from './use-active-section'

type SiteHeaderNavProps = {
  ariaLabel: string
  labels: Record<SectionId, string>
}

/** Links das seções no topo (telas largas). O link da seção na tela fica marcado, com o traço lima embaixo. */
export const SiteHeaderNav = ({ ariaLabel, labels }: SiteHeaderNavProps) => {
  const active = useActiveSection(NAV_SECTION_IDS)

  return (
    <nav aria-label={ariaLabel} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {NAV_SECTION_IDS.map((id) => (
          <li key={id}>
            <Link
              href={sectionHref(id)}
              aria-current={active === id ? 'location' : undefined}
              className={cn(
                'relative inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground',
                'after:absolute after:inset-x-4 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-primary-ink after:transition-transform after:duration-(--duration-slow) after:ease-smooth-out',
                'hover:after:scale-x-100 aria-[current=location]:text-foreground aria-[current=location]:after:scale-x-100',
              )}
            >
              {labels[id]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
