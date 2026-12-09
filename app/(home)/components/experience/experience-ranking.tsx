import { RANK_BARS } from './experience.constants'

/**
 * O ranking do card de usuários: as barras de um placar, a primeira em lima. Crescem da esquerda quando o bento chega
 * na tela (`use-experience-motion.ts`). Decorativo.
 */
export const ExperienceRanking = () => (
  <ol aria-hidden className="grid gap-2">
    {RANK_BARS.map((width, index) => (
      <li key={width} className="flex items-center gap-3">
        <span className="w-4 font-mono text-[0.68rem] text-muted-foreground tabular-nums">{index + 1}</span>
        <span className="h-2.5 flex-1 rounded-full bg-foreground/6">
          <span
            data-rank-bar
            style={{ width: `${width}%` }}
            className={
              index === 0
                ? 'block h-full origin-left rounded-full bg-primary'
                : 'block h-full origin-left rounded-full bg-foreground/25'
            }
          />
        </span>
      </li>
    ))}
  </ol>
)
