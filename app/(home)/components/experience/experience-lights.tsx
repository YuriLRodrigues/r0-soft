/**
 * Os sistemas no ar do card de sistemas: um painel de luzes, uma por sistema, cada uma acesa em lima. Acendem em
 * sequência quando o bento chega na tela (`use-experience-motion.ts`). Decorativo.
 */
export const ExperienceLights = ({ count }: { count: number }) => (
  <ul aria-hidden className="grid grid-cols-5 gap-2">
    {Array.from({ length: count }, (_, index) => (
      <li
        key={index}
        className="flex h-11 items-center justify-between rounded-xl border border-border bg-foreground/3 px-3"
      >
        <span className="h-1 w-6 rounded-full bg-foreground/15" />
        <span data-light className="size-2 rounded-full bg-primary shadow-[0_0_10px] shadow-primary/60" />
      </li>
    ))}
  </ul>
)
