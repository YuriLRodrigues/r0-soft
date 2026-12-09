import { cn } from '@/lib/utils'

/**
 * Marca da R0 Soft: o zero cortado (o "0" das fontes de código) num quadrado lima, ao lado do nome. O mesmo desenho
 * é o ícone da aba (`app/icon.svg`).
 */
export const R0Mark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden className={cn('size-8 shrink-0', className)}>
    <rect width="32" height="32" rx="9" className="fill-primary" />
    <ellipse cx="16" cy="16" rx="6.2" ry="8.6" fill="none" strokeWidth="3" className="stroke-primary-foreground" />
    <path d="M12.2 21.6 19.8 10.4" strokeWidth="2.6" strokeLinecap="round" className="stroke-primary-foreground" />
  </svg>
)

export const R0Logo = ({ className }: { className?: string }) => (
  <span className={cn('inline-flex items-center gap-2.5', className)}>
    <R0Mark />
    <span className="font-display text-[1.15rem] font-semibold tracking-[-0.03em]">
      R0 <span className="text-muted-foreground">Soft</span>
    </span>
  </span>
)
