import { DotGrid } from '@/components/interface/dot-grid'

/** Fundo do hero: os pontos que reagem ao ponteiro, a grade fina e o brilho lima atrás das telas. */
export const HeroBackground = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute inset-0 grid-lines opacity-60" />
    <div className="absolute top-[18%] right-[-10%] size-[42rem] max-w-[90vw] rounded-full bg-glow opacity-40 blur-[120px] dark:opacity-25" />
    <DotGrid
      dotSize={3}
      gap={22}
      baseColor="--dot-base"
      activeColor="--dot-active"
      proximity={130}
      shockStrength={3}
      fade={0.6}
      opacity={0.9}
      glow={0.6}
    />
    <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
  </div>
)
