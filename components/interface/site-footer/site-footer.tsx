import Link from 'next/link'

import { ArrowUp, ArrowUpRight } from 'lucide-react'

import { Container } from '@/components/ui/container'
import { R0Logo } from '@/components/ui/r0-logo'
import { MAIN_CONTENT_ID } from '@/components/ui/skip-link'
import { SECTION_IDS, sectionHref } from '@/config/navigation'
import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'
import { fill } from '@/lib/i18n'

import { FooterWordmark } from './footer-wordmark'

type SiteFooterProps = {
  copy: Dictionary['footer']
  nav: Dictionary['nav']
  links: Dictionary['about']['links']
  newTabLabel: string
  year: number
}

const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground'

/** Rodapé de todas as páginas: marca, seções, links de fora, a palavra gigante e os direitos. */
export const SiteFooter = ({ copy, nav, links, newTabLabel, year }: SiteFooterProps) => {
  const elsewhere = [
    { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, external: false },
    { label: links.linkedin, href: siteConfig.links.linkedin, external: true },
    { label: links.github, href: siteConfig.links.github, external: true },
    { label: links.portfolio, href: siteConfig.links.portfolio, external: true },
  ]

  return (
    <footer className="overflow-hidden border-t border-border pt-16 md:pt-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="grid content-start gap-4">
            <Link href="/" aria-label={nav.home} className="-m-2 w-fit rounded-xl p-2">
              <R0Logo />
            </Link>
            <p className="max-w-xs text-pretty text-muted-foreground">{copy.tagline}</p>
          </div>

          <nav aria-label={copy.sectionsTitle}>
            <h2 className="eyebrow text-muted-foreground">{copy.sectionsTitle}</h2>
            <ul className="mt-3 grid">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <Link href={sectionHref(id)} className={linkClass}>
                    {nav.labels[id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-muted-foreground">{copy.elsewhereTitle}</h2>
            <ul className="mt-3 grid">
              {elsewhere.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`${linkClass} break-all`}
                    {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {link.label}
                    {link.external && (
                      <>
                        <ArrowUpRight aria-hidden className="size-3.5" />
                        <span className="sr-only"> {newTabLabel}</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <FooterWordmark />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border py-6 text-sm text-muted-foreground">
          <p>{fill(copy.rights, { year })}</p>
          <p>{copy.madeBy}</p>
          <a href={`#${MAIN_CONTENT_ID}`} className={linkClass}>
            {copy.backToTop}
            <ArrowUp aria-hidden className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
