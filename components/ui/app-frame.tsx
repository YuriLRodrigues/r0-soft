import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type AppFrameProps = {
  title: string
  /** O que fica na ponta direita da barra (um período, uma URL). */
  aside?: ReactNode
  children: ReactNode
  className?: string
}

/** Moldura de janela de app (os três pontos, o título e o conteúdo) para as telas de exemplo. */
export const AppFrame = ({ title, aside, children, className }: AppFrameProps) => (
  <div
    className={cn(
      'overflow-hidden surface-card shadow-[0_30px_80px_-36px] shadow-black/25 dark:shadow-black/70',
      className,
    )}
  >
    <div className="flex items-center gap-3 border-b border-border px-4 py-3">
      <span className="flex shrink-0 gap-1.5">
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-primary" />
      </span>
      <p className="min-w-0 truncate text-sm font-medium">{title}</p>
      {aside && <div className="ml-auto shrink-0">{aside}</div>}
    </div>
    <div className="p-4">{children}</div>
  </div>
)
