import { CalendarCheck } from 'lucide-react'

import { AppFrame } from '@/components/ui/app-frame'
import type { Dictionary } from '@/content/locales/types'
import { cn } from '@/lib/utils'

import { LAYER_DEPTH } from './hero.constants'

type HeroAgendaCardProps = { copy: Dictionary['hero']['visual']['agenda'] }

/** Camada da frente, à esquerda: a agenda do dia, com o status de cada horário. */
export const HeroAgendaCard = ({ copy }: HeroAgendaCardProps) => (
  <div data-depth={LAYER_DEPTH.agenda} className="absolute bottom-0 left-[2%] w-[54%] min-w-56">
    <AppFrame title={copy.title} aside={<CalendarCheck aria-hidden className="size-4 text-primary-ink" />}>
      <ul className="grid gap-2">
        {copy.slots.map((slot, index) => {
          const confirmed = index < copy.slots.length - 1
          return (
            <li key={slot.time} className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-2">
              <span className="font-mono text-xs text-muted-foreground">{slot.time}</span>
              <span className="min-w-0 flex-1 truncate text-[0.8rem] font-medium">{slot.name}</span>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2 py-0.5 text-[0.62rem] font-medium',
                  confirmed ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground',
                )}
              >
                {slot.status}
              </span>
            </li>
          )
        })}
      </ul>
    </AppFrame>
  </div>
)
