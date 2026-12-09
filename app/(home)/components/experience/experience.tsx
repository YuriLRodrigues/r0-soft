import type { ReactNode } from 'react'

import { SpotlightCard } from '@/components/interface/spotlight-card'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import type { Dictionary, StatId } from '@/content/locales/types'
import { fill } from '@/lib/i18n'
import { cn } from '@/lib/utils'

import { ExperienceBento } from './experience-bento'
import { ExperienceDays } from './experience-days'
import { ExperienceLights } from './experience-lights'
import { ExperienceRanking } from './experience-ranking'
import { ExperienceStat } from './experience-stat'
import { ExperienceTrack } from './experience-track'
import { BENTO_SPAN } from './experience.constants'

type ExperienceProps = {
  copy: Dictionary['experience']
  stats: Record<StatId, number>
}

/** Um card de vidro do bento, no lugar do número (`BENTO_SPAN`). */
const BentoCard = ({ id, className, children }: { id: StatId; className?: string; children: ReactNode }) => (
  <li className={BENTO_SPAN[id]}>
    <SpotlightCard className={cn('flex h-full flex-col gap-8 p-7 md:p-9', className)}>{children}</SpotlightCard>
  </li>
)

/**
 * Tempo de mercado e os números que o currículo comprova, num bento de cards de vidro: os anos em destaque, com o
 * caminho da carreira, e cada outro número com um desenho do que ele quer dizer. O 0 do fundo passa atrás, desfocado.
 */
export const Experience = ({ copy, stats }: ExperienceProps) => (
  <section id="experience" aria-labelledby="experience-title" className="py-(--section-space)">
    <Container>
      <SectionHeading
        id="experience-title"
        eyebrow={copy.eyebrow}
        title={fill(copy.title, { years: stats.years })}
        description={copy.description}
        layout="split"
      />
      <ExperienceBento>
        <BentoCard id="years" className="justify-between gap-14">
          <ExperienceStat value={stats.years} copy={copy.stats.years} size="hero" />
          <ExperienceTrack copy={copy.track} />
        </BentoCard>
        <BentoCard id="systems" className="lg:flex-row lg:items-center lg:gap-10">
          <div className="lg:w-2/5">
            <ExperienceStat value={stats.systems} copy={copy.stats.systems} />
          </div>
          <div className="lg:flex-1">
            <ExperienceLights count={stats.systems} />
          </div>
        </BentoCard>
        <BentoCard id="users" className="justify-between">
          <ExperienceStat value={stats.users} copy={copy.stats.users} />
          <ExperienceRanking />
        </BentoCard>
        <BentoCard id="launch" className="justify-between">
          <ExperienceStat value={stats.launch} copy={copy.stats.launch} />
          <ExperienceDays />
        </BentoCard>
      </ExperienceBento>
    </Container>
  </section>
)
