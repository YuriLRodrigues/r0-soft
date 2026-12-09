import { LAUNCH_DAYS } from './experience.constants'

/**
 * O prazo do card de lançamento: dez dias numa régua, preenchidos em lima até antes do décimo. Enchem um a um quando o
 * bento chega na tela (`use-experience-motion.ts`). Decorativo.
 */
export const ExperienceDays = () => (
  <ol aria-hidden className="grid grid-cols-10 gap-1">
    {Array.from({ length: LAUNCH_DAYS.total }, (_, index) => (
      <li key={index} className="relative h-9 overflow-hidden rounded-md border border-border bg-foreground/3">
        {index < LAUNCH_DAYS.filled && <span data-day className="absolute inset-0 origin-bottom bg-primary" />}
      </li>
    ))}
  </ol>
)
