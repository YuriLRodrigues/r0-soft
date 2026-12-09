import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { Eyebrow } from './eyebrow'

type SectionHeadingProps = {
  /** Id do `<h2>`, que a seção usa no `aria-labelledby`. */
  id: string
  eyebrow: string
  title: ReactNode
  description?: string
  /** `split`: título à esquerda e descrição à direita a partir de telas largas. */
  layout?: 'stack' | 'split'
  className?: string
}

/** Cabeçalho de toda seção: rótulo, título (`h2`) e a descrição, no mesmo ritmo em todo o site. */
export const SectionHeading = ({
  id,
  eyebrow,
  title,
  description,
  layout = 'stack',
  className,
}: SectionHeadingProps) => (
  <div
    className={cn(
      'grid gap-5',
      layout === 'split' && 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16',
      className,
    )}
  >
    <div className="grid gap-5">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="max-w-3xl display-lg">
        {title}
      </h2>
    </div>
    {description && <p className="max-w-xl lead text-muted-foreground">{description}</p>}
  </div>
)
