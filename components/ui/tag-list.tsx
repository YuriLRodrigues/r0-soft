import { cn } from '@/lib/utils'

/** Etiquetas curtas (tags de uma solução, a stack de um projeto), em mono, no mesmo desenho em todo o site. */
export const TagList = ({ items, className }: { items: string[]; className?: string }) => (
  <ul className={cn('flex flex-wrap gap-2', className)}>
    {items.map((item) => (
      <li
        key={item}
        className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.7rem] text-muted-foreground"
      >
        {item}
      </li>
    ))}
  </ul>
)
