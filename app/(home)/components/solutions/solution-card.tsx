import type { LucideIcon } from 'lucide-react'

import { SpotlightCard } from '@/components/interface/spotlight-card'
import { TagList } from '@/components/ui/tag-list'

type SolutionCardProps = {
  index: number
  icon: LucideIcon
  title: string
  description: string
  tags: string[]
}

/** Um card de solução: ícone, número, título, o que entrega e as tags. A luz lima segue o ponteiro. */
export const SolutionCard = ({ index, icon: Icon, title, description, tags }: SolutionCardProps) => (
  <li>
    <SpotlightCard className="flex h-full flex-col p-7 md:p-8">
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
          <Icon aria-hidden className="size-5.5" strokeWidth={1.75} />
        </span>
        <span aria-hidden className="font-mono text-xs text-muted-foreground">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="mt-10 display-sm">{title}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">{description}</p>
      <TagList items={tags} className="mt-auto pt-7" />
    </SpotlightCard>
  </li>
)
