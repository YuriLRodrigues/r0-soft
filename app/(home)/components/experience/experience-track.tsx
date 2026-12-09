import type { Dictionary } from '@/content/locales/types'

/**
 * O caminho no card dos anos: as paradas da carreira numa linha, a última (hoje) em lima. A linha se desenha e as
 * paradas sobem quando o bento chega na tela (`use-experience-motion.ts`).
 */
export const ExperienceTrack = ({ copy }: { copy: Dictionary['experience']['track'] }) => (
  <div>
    <p className="font-mono text-[0.72rem] tracking-[0.18em] text-muted-foreground uppercase">{copy.label}</p>
    <ol className="relative mt-6 grid grid-cols-3 gap-4">
      <span
        aria-hidden
        data-track-line
        className="absolute top-[0.3125rem] right-[calc(33%-0.75rem)] left-1.5 h-px origin-left bg-linear-to-r from-border-strong to-primary-ink"
      />
      {copy.stops.map(({ when, what }, index) => {
        const now = index === copy.stops.length - 1
        return (
          <li key={what} data-track-stop className="relative grid content-start gap-2">
            <span
              aria-hidden
              className={
                now
                  ? 'size-2.5 rounded-full bg-primary shadow-[0_0_0_5px] shadow-primary/20'
                  : 'size-2.5 rounded-full border border-border-strong bg-background'
              }
            />
            <span className="mt-2 font-mono text-[0.72rem] text-muted-foreground">{when}</span>
            <span className="text-sm leading-snug font-medium text-pretty">{what}</span>
          </li>
        )
      })}
    </ol>
  </div>
)
