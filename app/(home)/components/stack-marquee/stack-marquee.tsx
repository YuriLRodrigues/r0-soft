import { Container } from '@/components/ui/container'
import type { Dictionary } from '@/content/locales/types'

import { StackMarqueeTrack } from './stack-marquee-track'

type StackMarqueeProps = {
  copy: Dictionary['stack']
  common: Pick<Dictionary['common'], 'pauseAnimation' | 'resumeAnimation'>
}

/** Faixa entre o hero e as soluções: as tecnologias do dia a dia, correndo devagar. */
export const StackMarquee = ({ copy, common }: StackMarqueeProps) => (
  <section aria-label={copy.label} className="border-y border-border py-8 md:py-10">
    {/* `grid-cols-1` é `minmax(0, 1fr)`: sem ele, a coluna cresce até a largura da faixa inteira. */}
    <Container className="grid grid-cols-1 gap-5">
      <p className="eyebrow text-muted-foreground">{copy.label}</p>
      <StackMarqueeTrack
        label={copy.label}
        items={copy.items}
        pauseLabel={common.pauseAnimation}
        resumeLabel={common.resumeAnimation}
      />
    </Container>
  </section>
)
