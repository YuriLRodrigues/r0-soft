import { Container } from '@/components/ui/container'
import type { Dictionary } from '@/content/locales/types'

import { SystemsMarqueeTrack } from './systems-marquee-track'

type SystemsMarqueeProps = {
  copy: Dictionary['systems']
}

/** Faixa entre o hero e as soluções: os tipos de sistema que a R0 Soft faz, correndo devagar. */
export const SystemsMarquee = ({ copy }: SystemsMarqueeProps) => (
  <section aria-label={copy.label} className="border-y border-border py-8 md:py-10">
    {/* `grid-cols-1` é `minmax(0, 1fr)`: sem ele, a coluna cresce até a largura da faixa inteira. */}
    <Container className="grid grid-cols-1 gap-5">
      <p className="eyebrow text-muted-foreground">{copy.label}</p>
      <SystemsMarqueeTrack label={copy.label} items={copy.items} />
    </Container>
  </section>
)
