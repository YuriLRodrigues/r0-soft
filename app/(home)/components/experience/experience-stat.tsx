import { AnimatedNumber } from '@/components/interface/animated-number'
import type { Dictionary, StatId } from '@/content/locales/types'
import { fill } from '@/lib/i18n'
import { cn } from '@/lib/utils'

type ExperienceStatProps = {
  value: number
  copy: Dictionary['experience']['stats'][StatId]
  /** `hero`: o número gigante do card dos anos. */
  size?: 'hero' | 'base'
}

/**
 * Um número da seção de experiência. O que se vê (número que corre e rótulo) fica escondido do leitor de tela, que
 * lê a frase inteira do `spoken` ("Mais de 10 sistemas no ar"), sem pedaço solto.
 */
export const ExperienceStat = ({ value, copy, size = 'base' }: ExperienceStatProps) => (
  <div className="grid content-start gap-3">
    <p
      aria-hidden
      className={cn(
        'font-display leading-[0.85] font-semibold tracking-[-0.05em] tabular-nums',
        size === 'hero' ? 'text-[clamp(7rem,4rem+9vw,12.5rem)]' : 'text-[clamp(3rem,2rem+3.4vw,4.5rem)]',
      )}
    >
      {copy.prefix && <span className="text-primary-ink">{copy.prefix}</span>}
      <AnimatedNumber value={value} />
      {copy.suffix && <span className="text-[0.5em] tracking-tight">{copy.suffix}</span>}
    </p>
    <p className="sr-only">{fill(copy.spoken, { value })}</p>
    <p aria-hidden className={cn('font-medium', size === 'hero' && 'text-lg')}>
      {copy.label}
    </p>
    <p className="max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">{copy.detail}</p>
  </div>
)
