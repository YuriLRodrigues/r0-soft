import type { CSSProperties } from 'react'

import { AppFrame } from '@/components/ui/app-frame'
import type { Dictionary } from '@/content/locales/types'
import { cn } from '@/lib/utils'

import { DASHBOARD_BARS, LAYER_DEPTH } from './hero.constants'

type HeroDashboardCardProps = { copy: Dictionary['hero']['visual']['dashboard'] }

const PEAK = DASHBOARD_BARS.indexOf(Math.max(...DASHBOARD_BARS))

/** Camada de trás: o painel com os números da semana e o gráfico de barras, que cresce ao carregar. */
export const HeroDashboardCard = ({ copy }: HeroDashboardCardProps) => (
  <div data-depth={LAYER_DEPTH.dashboard} className="absolute top-[4%] left-0 w-[94%] sm:top-[13%] sm:w-[84%]">
    <AppFrame
      title={copy.title}
      aside={
        <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.65rem] text-muted-foreground">
          {copy.period}
        </span>
      }
    >
      <dl className="grid grid-cols-3 gap-2">
        {copy.metrics.map((metric) => (
          <div key={metric.label} className="rounded-xl bg-surface-2 px-3 py-2.5">
            <dt className="truncate text-[0.68rem] text-muted-foreground">{metric.label}</dt>
            <dd className="font-display text-base font-semibold tracking-tight sm:text-lg">{metric.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-[0.68rem] text-muted-foreground">{copy.chart}</p>
      <div className="mt-2 flex h-24 items-end gap-2 sm:h-28">
        {DASHBOARD_BARS.map((height, index) => (
          <span
            key={copy.days[index]}
            data-grow
            style={{ height: `${height}%`, '--grow-index': index } as CSSProperties}
            className={cn('flex-1 rounded-md', index === PEAK ? 'bg-primary' : 'bg-foreground/12')}
          />
        ))}
      </div>
      <div className="mt-2 flex gap-2 font-mono text-[0.62rem] text-muted-foreground">
        {copy.days.map((day) => (
          <span key={day} className="flex-1 text-center">
            {day}
          </span>
        ))}
      </div>
    </AppFrame>
  </div>
)
