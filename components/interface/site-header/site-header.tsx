import Link from 'next/link'

import { ArrowUpRight } from 'lucide-react'

import { R0Logo } from '@/components/interface/r0-logo'
import { ThemeToggle } from '@/components/interface/theme-toggle'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { sectionHref } from '@/config/navigation'
import type { Dictionary } from '@/content/locales/types'

import { SiteHeaderFrame } from './site-header-frame'
import { SiteHeaderMobileMenu } from './site-header-mobile-menu'
import { SiteHeaderNav } from './site-header-nav'

type SiteHeaderProps = {
  nav: Dictionary['nav']
  common: Dictionary['common']
}

/** Topo fixo: a marca, as seções, o tema e o botão de contato. Abaixo de 1024px, o menu de tela cheia. */
export const SiteHeader = ({ nav, common }: SiteHeaderProps) => {
  const themeLabels = { toDark: common.themeToDark, toLight: common.themeToLight }

  return (
    <SiteHeaderFrame>
      <Container className="flex h-(--header-height) items-center justify-between gap-6">
        <Link href="/" aria-label={nav.home} className="-m-2 rounded-xl p-2">
          <R0Logo followSections />
        </Link>

        <SiteHeaderNav ariaLabel={nav.ariaLabel} labels={nav.labels} />

        <div className="flex items-center gap-1.5">
          <ThemeToggle labels={themeLabels} className="max-lg:hidden" />
          <ButtonLink href={sectionHref('contact')} size="sm" className="max-sm:hidden">
            {nav.cta}
            <ArrowUpRight
              aria-hidden
              className="transition-transform duration-(--duration-fast) group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />
          </ButtonLink>
          <SiteHeaderMobileMenu
            labels={nav.labels}
            ariaLabel={nav.ariaLabel}
            cta={nav.cta}
            openLabel={common.openMenu}
            closeLabel={common.closeMenu}
            themeLabels={themeLabels}
          />
        </div>
      </Container>
    </SiteHeaderFrame>
  )
}
