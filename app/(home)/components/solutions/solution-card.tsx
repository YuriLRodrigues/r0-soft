import type { LucideIcon } from 'lucide-react'

import { SpotlightCard } from '@/components/interface/spotlight-card'
import { TagList } from '@/components/ui/tag-list'

type SolutionCardProps = {
  index: number
  icon: LucideIcon
  title: string
  description: string
  tags: string[]
  /** A ilustração do topo do card (`SOLUTION_ART`): uma cena do negócio do cliente. Decorativa. */
  art: (props: { className?: string }) => React.JSX.Element
}

/**
 * Um card de solução: a cena ilustrada no topo (aproxima um pouco no hover), o ícone, o número, o título, o que entrega
 * e as tags. A cena é protegida contra arrastar e salvar (`data-protected`).
 */
export const SolutionCard = ({ index, icon: Icon, title, description, tags, art: Art }: SolutionCardProps) => (
  <li className="group">
    <SpotlightCard className="flex h-full flex-col p-7 md:p-8">
      <div
        aria-hidden
        data-protected
        className="relative -mx-3 -mt-3 mb-8 aspect-[8/5] overflow-hidden rounded-[calc(var(--radius-card)-0.375rem)] border border-border bg-surface-2/60 md:-mx-4 md:-mt-4"
      >
        <Art className="h-full transition-transform duration-(--duration-slow) ease-smooth-out group-hover:scale-[1.04]" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-b from-transparent to-surface" />
      </div>
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-2xl metal-glass">
          <Icon aria-hidden className="size-5.5" strokeWidth={1.75} />
        </span>
        <span aria-hidden className="font-mono text-xs text-muted-foreground">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="mt-8 display-sm">{title}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">{description}</p>
      <TagList items={tags} className="mt-auto pt-7" />
    </SpotlightCard>
  </li>
)
