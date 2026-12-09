import { AnimatedNumber } from '@/components/interface/animated-number'
import type { Dictionary, StatId } from '@/content/locales/types'
import { fill } from '@/lib/i18n'

type ExperienceStatProps = {
  value: number
  copy: Dictionary['experience']['stats'][StatId]
}

/**
 * Um número da seção de experiência. O que se vê (número que corre e rótulo) fica escondido do leitor de tela, que
 * lê a frase inteira do `spoken` ("Mais de 10 sistemas em produção"), sem pedaço solto.
 */
export const ExperienceStat = ({ value, copy }: ExperienceStatProps) => (
  <li className="grid content-start gap-3 border-t border-border-strong pt-6">
    <p
      aria-hidden
      className="font-display text-[clamp(3rem,2rem+3.4vw,4.75rem)] leading-none font-semibold tracking-[-0.045em] tabular-nums"
    >
      {copy.prefix && <span className="text-primary-ink">{copy.prefix}</span>}
      <AnimatedNumber value={value} />
      {copy.suffix && <span className="text-[0.5em] tracking-tight">{copy.suffix}</span>}
    </p>
    <p className="sr-only">{fill(copy.spoken, { value })}</p>
    <p aria-hidden className="font-medium">
      {copy.label}
    </p>
    <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{copy.detail}</p>
  </li>
)
