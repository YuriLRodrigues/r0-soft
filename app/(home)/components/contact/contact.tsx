import { ArrowUpRight, Mail } from 'lucide-react'

import { OpeningPanel } from '@/components/interface/opening-panel'
import { LinkedinIcon } from '@/components/ui/brand-icons'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'

import { CopyEmailButton } from './copy-email-button'

type ContactProps = {
  copy: Dictionary['contact']
  newTabLabel: string
}

/**
 * Fechamento da página, com a abertura R0: o lima se abre a partir da barra de "r0/soft" até tomar a tela inteira
 * quando a seção chega ao topo, o 0 de vidro do fundo (`PageBackdrop`) entra nele e o conteúdo sobe em sequência (o e-mail à vista, o
 * botão que abre o e-mail com o assunto pronto, o de copiar e o LinkedIn). Dentro do painel, o anel de foco vira
 * grafite (o lima sumiria no lima).
 */
export const Contact = ({ copy, newTabLabel }: ContactProps) => {
  const { email } = siteConfig.contact
  const mailto = `mailto:${email}?subject=${encodeURIComponent(copy.emailSubject)}`

  return (
    <section id="contact" aria-labelledby="contact-title">
      <OpeningPanel className="flex min-h-svh items-center bg-primary py-24 text-primary-foreground [--ring:var(--primary-foreground)] md:py-32">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,color-mix(in_oklch,var(--primary-foreground)_16%,transparent)_1px,transparent_0)] mask-[radial-gradient(ellipse_80%_70%_at_85%_20%,black,transparent_75%)] bg-size-[22px_22px]"
        />
        <Container className="relative">
          <p data-opening-item className="inline-flex items-center gap-2.5 eyebrow text-primary-foreground/70">
            <span aria-hidden className="size-1.5 rounded-full bg-primary-foreground" />
            {copy.eyebrow}
          </p>
          <h2 id="contact-title" data-opening-item className="mt-6 max-w-3xl display-2xl">
            {copy.title}
          </h2>
          <p data-opening-item className="mt-6 max-w-xl lead text-primary-foreground/75">
            {copy.description}
          </p>

          <p
            data-opening-item
            className="mt-10 font-display text-[clamp(1.35rem,0.9rem+2vw,2.4rem)] font-semibold tracking-tight break-all"
          >
            {email}
          </p>

          <div data-opening-item className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={mailto} variant="inverse" size="lg">
              <Mail aria-hidden />
              {copy.emailCta}
            </ButtonLink>
            <CopyEmailButton email={email} label={copy.copyEmail} copiedLabel={copy.emailCopied} />
            <ButtonLink
              href={siteConfig.links.linkedin}
              external
              newTabLabel={newTabLabel}
              variant="inverseOutline"
              size="lg"
            >
              <LinkedinIcon />
              {copy.linkedinCta}
              <ArrowUpRight aria-hidden />
            </ButtonLink>
          </div>
        </Container>
      </OpeningPanel>
    </section>
  )
}
