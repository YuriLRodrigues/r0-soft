import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import type { Dictionary, StatId } from '@/content/locales/types'
import { STAT_ORDER } from '@/content/stats'
import { fill } from '@/lib/i18n'

import { ExperienceStat } from './experience-stat'

type ExperienceProps = {
  copy: Dictionary['experience']
  stats: Record<StatId, number>
}

/** Tempo de mercado e os números que o currículo comprova, num painel só. */
export const Experience = ({ copy, stats }: ExperienceProps) => (
  <section id="experience" aria-labelledby="experience-title" className="py-(--section-space)">
    <Container>
      <div className="relative isolate overflow-hidden rounded-(--radius-panel) border border-border bg-surface px-6 py-12 md:px-14 md:py-16">
        <div aria-hidden className="absolute inset-0 -z-10 grid-lines opacity-50" />
        <div
          aria-hidden
          className="absolute -top-40 -right-32 -z-10 size-[30rem] rounded-full bg-glow opacity-50 blur-[110px] dark:opacity-30"
        />
        <SectionHeading
          id="experience-title"
          eyebrow={copy.eyebrow}
          title={fill(copy.title, { years: stats.years })}
          description={copy.description}
          layout="split"
        />
        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {STAT_ORDER.map((id) => (
            <ExperienceStat key={id} value={stats[id]} copy={copy.stats[id]} />
          ))}
        </ul>
      </div>
    </Container>
  </section>
)
