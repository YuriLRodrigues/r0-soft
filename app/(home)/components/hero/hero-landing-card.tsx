import { Lock } from 'lucide-react'

import type { Dictionary } from '@/content/locales/types'

import { LAYER_DEPTH } from './hero.constants'

type HeroLandingCardProps = { copy: Dictionary['hero']['visual']['landing'] }

const RING = 2 * Math.PI * 15

/** Camada do meio, à direita: uma landing page no ar, com as notas de desempenho e SEO. Some no celular, onde não cabe. */
export const HeroLandingCard = ({ copy }: HeroLandingCardProps) => (
  <div data-depth={LAYER_DEPTH.landing} className="absolute top-0 right-0 w-[46%] min-w-48 max-sm:hidden">
    <div className="overflow-hidden surface-card shadow-[0_30px_80px_-36px] shadow-black/25 dark:shadow-black/70">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
        <Lock aria-hidden className="size-3 text-muted-foreground" />
        <span className="truncate font-mono text-[0.65rem] text-muted-foreground">{copy.url}</span>
      </div>
      <div className="grid gap-2 p-3.5">
        <span className="mb-1 inline-flex items-center gap-1.5 text-[0.62rem] font-medium text-primary-ink">
          <span className="size-1.5 rounded-full bg-primary" />
          {copy.title}
        </span>
        <span className="h-2.5 w-4/5 rounded-full bg-foreground/80" />
        <span className="h-1.5 w-full rounded-full bg-foreground/12" />
        <span className="h-1.5 w-2/3 rounded-full bg-foreground/12" />
        <span className="mt-1 h-5 w-20 rounded-full bg-primary" />
      </div>
      <div className="flex items-center justify-around gap-2 border-t border-border px-3 py-3">
        {copy.metrics.map((metric) => (
          <div key={metric.label} className="grid justify-items-center gap-1">
            <span className="relative grid size-11 place-items-center">
              <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" strokeWidth="3" className="stroke-foreground/10" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={RING}
                  strokeDashoffset={RING * (1 - Number(metric.value) / 100)}
                  className="stroke-primary-ink"
                />
              </svg>
              <span className="font-mono text-[0.7rem] font-semibold">{metric.value}</span>
            </span>
            <span className="text-[0.62rem] text-muted-foreground">{metric.label}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
)
