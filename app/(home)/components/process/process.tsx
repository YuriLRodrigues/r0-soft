import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import type { Dictionary } from '@/content/locales/types'

import { ProcessSteps } from './process-steps'

/** Como um projeto anda, em quatro passos. O título fica preso ao lado (sticky) enquanto os passos rolam. */
export const Process = ({ copy }: { copy: Dictionary['process'] }) => (
  <section id="process" aria-labelledby="process-title" className="py-(--section-space)">
    <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-20">
      <div className="lg:sticky lg:top-[calc(var(--header-height)+3rem)] lg:self-start">
        <SectionHeading id="process-title" eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      </div>
      <ProcessSteps steps={copy.steps} />
    </Container>
  </section>
)
