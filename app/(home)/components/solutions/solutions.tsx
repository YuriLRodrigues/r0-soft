import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import type { Dictionary } from '@/content/locales/types'

import { SOLUTION_ART } from './solution-art'
import { SolutionCard } from './solution-card'
import { SOLUTION_ICONS, SOLUTION_ORDER } from './solutions.constants'

/**
 * As seis soluções da R0 Soft, cada uma com a cena ilustrada do negócio do cliente (`SOLUTION_ART`): o que mais se
 * vende primeiro.
 */
export const Solutions = ({ copy }: { copy: Dictionary['solutions'] }) => (
  <section id="solutions" aria-labelledby="solutions-title" className="py-(--section-space)">
    <Container>
      <SectionHeading
        id="solutions-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        layout="split"
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {SOLUTION_ORDER.map((id, index) => (
          <SolutionCard key={id} index={index} icon={SOLUTION_ICONS[id]} art={SOLUTION_ART[id]} {...copy.items[id]} />
        ))}
      </ul>
    </Container>
  </section>
)
