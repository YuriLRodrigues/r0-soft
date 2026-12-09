import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/eyebrow'
import { sectionHref } from '@/config/navigation'
import type { Dictionary } from '@/content/locales/types'
import { enterOrder } from '@/lib/enter'
import { fill } from '@/lib/i18n'

import { HeroAgendaCard } from './hero-agenda-card'
import { HeroBackground } from './hero-background'
import { HeroDashboardCard } from './hero-dashboard-card'
import { HeroLandingCard } from './hero-landing-card'
import { HeroToast } from './hero-toast'
import { HeroVisual } from './hero-visual'

type HeroProps = {
  copy: Dictionary['hero']
  years: number
}

/**
 * Primeira tela: o que a R0 Soft faz, os fatos que provam e a composição de telas em camadas. O texto entra uma vez
 * e fica parado; quem se move no scroll são as telas.
 */
export const Hero = ({ copy, years }: HeroProps) => (
  <section
    aria-labelledby="hero-title"
    className="relative isolate flex items-center overflow-clip pt-[calc(var(--header-height)+3rem)] pb-20 lg:min-h-dvh lg:pb-16"
  >
    <HeroBackground />

    <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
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

      <HeroVisual>
        <HeroDashboardCard copy={copy.visual.dashboard} />
        <HeroLandingCard copy={copy.visual.landing} />
        <HeroAgendaCard copy={copy.visual.agenda} />
        <HeroToast text={copy.visual.toast} />
      </HeroVisual>
    </Container>
  </section>
)
