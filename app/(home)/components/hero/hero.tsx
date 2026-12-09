import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/eyebrow'
import { sectionHref } from '@/config/navigation'
import type { Dictionary } from '@/content/locales/types'
import { enterOrder } from '@/lib/enter'
import { fill } from '@/lib/i18n'
import { INTRO_SCRIPT } from '@/lib/intro'

import { HeroBackground } from './hero-background'
import { HeroIntroCurtain } from './hero-intro-curtain'
import { HeroLogo } from './hero-logo'

type HeroProps = {
  copy: Dictionary['hero']
  years: number
}

/**
 * Primeira tela: o que a R0 Soft faz, os fatos que provam e a logo em metal. Na primeira visita da sessão, a logo se
 * forma no meio da tela antes de ir para o lugar dela (`lib/intro.ts`). O texto entra uma vez e fica parado.
 *
 * A seção não cria contexto de empilhamento (`isolate`) de propósito: o 0 de metal mora no fundo da página
 * (`PageBackdrop`, em `-z-10`) e precisa passar entre as camadas do hero, na frente do fundo (`-z-30`) e da órbita
 * (`-z-20`), atrás das etiquetas e do texto.
 */
export const Hero = ({ copy, years }: HeroProps) => (
  <section
    aria-labelledby="hero-title"
    data-intro-stage
    className="relative flex items-center overflow-clip pt-[calc(var(--header-height)+3rem)] pb-20 lg:min-h-dvh lg:pb-16"
  >
    {/* Liga a abertura antes da primeira pintura, para a cortina já nascer cobrindo a página. */}
    <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
    <HeroBackground />
    <HeroIntroCurtain caption={copy.intro} />

    <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
      <div className="max-w-2xl">
        <Eyebrow data-enter style={enterOrder(0)}>
          {copy.eyebrow}
        </Eyebrow>

        <h1 id="hero-title" data-enter style={enterOrder(1)} className="mt-6 display-hero">
          {copy.titleLead} <span className="hero-mark">{copy.titleAccent}</span>
        </h1>

        <p data-enter style={enterOrder(2)} className="mt-7 max-w-xl lead text-muted-foreground">
          {copy.description}
        </p>

        <div data-enter style={enterOrder(3)} className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={sectionHref('contact')} size="lg">
            {copy.primaryCta}
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-(--duration-fast) group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />
          </ButtonLink>
          <ButtonLink href={sectionHref('solutions')} size="lg" variant="outline">
            {copy.secondaryCta}
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>

        <ul
          data-enter
          style={enterOrder(4)}
          className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 font-mono text-[0.8rem] text-muted-foreground"
        >
          {copy.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <span aria-hidden className="size-1 rounded-full bg-primary-ink" />
              {fill(fact, { years })}
            </li>
          ))}
        </ul>
      </div>

      <HeroLogo orbit={copy.orbit} />
    </Container>
  </section>
)
