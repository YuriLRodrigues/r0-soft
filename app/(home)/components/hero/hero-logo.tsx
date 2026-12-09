'use client'

import { enterOrder } from '@/lib/enter'
import { cn } from '@/lib/utils'

import { ORBIT_POSITIONS } from './hero.constants'
import { useHeroLogo } from './use-hero-logo'

/**
 * O lugar da logo da R0 Soft no hero: a órbita e as três frentes de trabalho em volta, e o `data-zero-home` no meio,
 * onde o 0 de metal (que mora no fundo da página, `PageBackdrop`) fica enquanto o hero está na tela. A abertura move
 * esse lugar e o 0 vai junto (`use-hero-logo.ts`). As camadas ficam fora de um contexto de empilhamento próprio para o
 * 0 passar entre elas: o brilho e a órbita atrás dele (`-z-20`), as etiquetas na frente. Decorativa: o que as
 * etiquetas dizem já está no texto do hero.
 */
export const HeroLogo = ({ orbit }: { orbit: string[] }) => {
  const { stageRef } = useHeroLogo()

  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md select-none lg:max-w-none">
      <div
        data-enter
        style={enterOrder(2)}
        className="absolute inset-[14%] -z-20 rounded-full bg-glow opacity-45 blur-[90px] dark:opacity-30"
      />
      <svg
        data-enter
        style={enterOrder(3)}
        viewBox="0 0 100 100"
        className="absolute inset-[3%] -z-20 overflow-visible"
      >
        <ellipse
          cx="50"
          cy="50"
          rx="47"
          ry="33"
          transform="rotate(-24 50 50)"
          fill="none"
          strokeWidth="0.25"
          className="stroke-foreground/25"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="47"
          transform="rotate(18 50 50)"
          fill="none"
          strokeWidth="0.2"
          strokeDasharray="0.6 1.4"
          className="stroke-foreground/30"
        />
      </svg>

      <div ref={stageRef} data-zero-home className="absolute inset-0" />

      {orbit.map((label, index) => (
        <span
          key={label}
          data-enter
          style={enterOrder(5 + index)}
          className={cn(
            'absolute z-30 inline-flex items-center gap-2 rounded-full border border-border py-1.5 pr-3.5 pl-2.5 font-mono text-[0.72rem] text-muted-foreground shadow-[0_16px_40px_-24px] shadow-black/40 surface-glass',
            ORBIT_POSITIONS[index],
          )}
        >
          <span className="size-1.5 rounded-full bg-primary" />
          {label}
        </span>
      ))}
    </div>
  )
}
