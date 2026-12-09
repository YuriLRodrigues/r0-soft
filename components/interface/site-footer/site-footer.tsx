import Link from 'next/link'

import { ArrowUp } from 'lucide-react'

import { R0Logo } from '@/components/interface/r0-logo'
import { Reveal } from '@/components/interface/reveal'
import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/eyebrow'
import { MAIN_CONTENT_ID } from '@/components/ui/skip-link'
import { SECTION_IDS, sectionHref } from '@/config/navigation'
import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'
import { fill } from '@/lib/i18n'

import { type FooterLink, FooterLinks } from './footer-links'
import { FooterMark } from './footer-mark'
import { FooterWordmark } from './footer-wordmark'

type SiteFooterProps = {
  copy: Dictionary['footer']
  nav: Dictionary['nav']
  links: Dictionary['about']['links']
  /** Os rótulos dos contatos e a mensagem pronta do WhatsApp (os mesmos do botão de contato). */
  contact: Dictionary['contactDock']
  emailSubject: string
  newTabLabel: string
  year: number
}

/**
 * Rodapé de todas as páginas, em duas partes. O fecho: o que quer dizer o nome, ao lado do lugar onde o 0 de metal
 * pousa (`FooterMark`). O diretório: a logo, as seções, os contatos e os links de fora, a marca em tamanho de cartaz e a
 * linha dos direitos.
 */
export const SiteFooter = ({ copy, nav, links, contact, emailSubject, newTabLabel, year }: SiteFooterProps) => {
  const { email, whatsapp } = siteConfig.contact

  const sections: FooterLink[] = SECTION_IDS.map((id) => ({
    label: nav.labels[id],
    href: sectionHref(id),
    route: true,
  }))
  const contacts: FooterLink[] = [
    { label: contact.email, href: `mailto:${email}?subject=${encodeURIComponent(emailSubject)}` },
    {
      label: contact.whatsapp,
      href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`,
      external: true,
    },
    { label: contact.linkedin, href: siteConfig.links.linkedin, external: true },
  ]
  const elsewhere: FooterLink[] = [
    { label: links.github, href: siteConfig.links.github, external: true },
    { label: links.portfolio, href: siteConfig.links.portfolio, external: true },
    { label: links.resume, href: siteConfig.links.resume, external: true },
  ]

  return (
    <footer className="overflow-hidden border-t border-border">
      <Reveal>
        <Container>
          <div className="grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div>
              <Eyebrow data-reveal="up">{copy.brand.eyebrow}</Eyebrow>
              <h2 data-reveal="lines" className="mt-6 display-2xl text-balance">
                {copy.brand.nameLead} <span className="text-primary-ink">{copy.brand.nameAccent}</span>
              </h2>
              <p
                data-reveal="up"
                className="mt-8 max-w-xl text-pretty text-muted-foreground md:text-lg md:leading-relaxed"
              >
                {copy.brand.description}
              </p>
            </div>
            <FooterMark />
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-t border-border pt-14 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
            <div data-reveal="up" className="col-span-2 grid content-start gap-4 sm:col-span-3 lg:col-span-1">
              <Link href="/" aria-label={nav.home} className="-m-2 w-fit rounded-xl p-2">
                <R0Logo />
              </Link>
              <p className="max-w-xs text-pretty text-muted-foreground">{copy.tagline}</p>
            </div>
            <FooterLinks nav title={copy.sectionsTitle} links={sections} newTabLabel={newTabLabel} />
            <FooterLinks title={copy.contactTitle} links={contacts} newTabLabel={newTabLabel} />
            <FooterLinks title={copy.elsewhereTitle} links={elsewhere} newTabLabel={newTabLabel} />
          </div>

          <div className="mt-16 md:mt-24">
            <FooterWordmark />
          </div>

          {/* A folga de baixo tira os direitos de trás do botão de contato, que fica fixo no canto. */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border pt-6 pb-24 text-sm text-muted-foreground md:mt-10">
            <p>{fill(copy.rights, { year })}</p>
            <a
              href={`#${MAIN_CONTENT_ID}`}
              className="inline-flex min-h-11 items-center gap-1.5 transition-colors duration-(--duration-fast) hover:text-foreground"
            >
              {copy.backToTop}
              <ArrowUp aria-hidden className="size-4" />
            </a>
          </div>
        </Container>
      </Reveal>
    </footer>
  )
}
