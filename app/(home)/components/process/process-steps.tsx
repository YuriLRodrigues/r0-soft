'use client'

import type { Dictionary } from '@/content/locales/types'

import { useProcessProgress } from './use-process-progress'

type ProcessStepsProps = { steps: Dictionary['process']['steps'] }

/** Os passos numa linha vertical; o marcador e o título acendem quando a linha lima chega no passo. */
export const ProcessSteps = ({ steps }: ProcessStepsProps) => {
  const { listRef } = useProcessProgress()

  return (
    <ol ref={listRef} className="relative">
      <span aria-hidden className="absolute top-2 bottom-2 left-5.5 w-px bg-border-strong">
        <span data-progress-fill className="absolute inset-0 origin-top bg-primary-ink" />
      </span>

      {steps.map((step, index) => (
        <li key={step.title} data-step data-active="true" className="group relative pb-14 pl-20 last:pb-0">
          <span
            aria-hidden
            className="absolute top-0 left-0 grid size-11 place-items-center rounded-full border border-border-strong bg-background font-mono text-xs text-muted-foreground transition-[background-color,border-color,color,scale] duration-(--duration-medium) ease-smooth-out group-data-[active=true]:scale-105 group-data-[active=true]:border-primary group-data-[active=true]:bg-primary group-data-[active=true]:text-primary-foreground"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="pt-2 display-md text-muted-foreground transition-colors duration-(--duration-medium) group-data-[active=true]:text-foreground">
            {step.title}
          </h3>
          <p className="mt-3 max-w-lg leading-relaxed text-pretty text-muted-foreground">{step.description}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-[0.72rem] text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            {step.deliverable}
          </p>
        </li>
      ))}
    </ol>
  )
}
