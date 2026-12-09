'use client'

import { SpotlightCard } from '@/components/interface/spotlight-card'
import type { Dictionary } from '@/content/locales/types'

import { useProcessProgress } from './use-process-progress'

type ProcessStepsProps = { steps: Dictionary['process']['steps'] }

/**
 * Os passos em cards de vidro ao longo de uma linha vertical. Quando a linha lima chega num passo, ele acende: a
 * bolinha de metal (a mesma do menu) aparece no marcador, o número grande em contorno fica lima e o título clareia.
 * O número fica no canto do card; no celular, sobe para cima do título. O 0 do fundo passa atrás, desfocado.
 */
export const ProcessSteps = ({ steps }: ProcessStepsProps) => {
  const { listRef } = useProcessProgress()

  return (
    <ol ref={listRef} className="relative grid gap-5">
      <span aria-hidden className="absolute top-12 bottom-12 left-5.5 w-px bg-border-strong">
        <span data-progress-fill className="absolute inset-0 origin-top bg-primary-ink" />
      </span>

      {steps.map((step, index) => (
        <li key={step.title} data-step data-active="true" className="group relative pl-16 sm:pl-20">
          <span
            aria-hidden
            className="absolute top-7 left-0 grid size-11 place-items-center rounded-full border border-border-strong bg-background transition-[border-color,scale] duration-(--duration-medium) ease-smooth-out group-data-[active=true]:scale-105 group-data-[active=true]:border-primary-ink"
          >
            <span className="size-1.5 rounded-full bg-border-strong" />
            <span className="absolute size-3.5 scale-0 metal-dot transition-[scale] duration-(--duration-medium) ease-smooth-out group-data-[active=true]:scale-100" />
          </span>

          <SpotlightCard className="overflow-hidden p-6 sm:p-8">
            <span
              aria-hidden
              className="pointer-events-none block numeral-outline text-[3.75rem] select-none group-data-[active=true]:[--numeral-stroke:var(--primary-ink)] sm:absolute sm:-top-1 sm:right-5 sm:text-[7rem]"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="relative mt-5 display-md text-muted-foreground transition-colors duration-(--duration-medium) group-data-[active=true]:text-foreground sm:mt-0 sm:max-w-[70%]">
              {step.title}
            </h3>
            <p className="relative mt-3 max-w-lg leading-relaxed text-pretty text-muted-foreground sm:max-w-[min(32rem,72%)]">
              {step.description}
            </p>
            <p className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-3 py-1 font-mono text-[0.72rem] text-muted-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-primary" />
              {step.deliverable}
            </p>
          </SpotlightCard>
        </li>
      ))}
    </ol>
  )
}
