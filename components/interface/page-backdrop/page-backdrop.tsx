'use client'

import { MetallicPaint } from '@/components/interface/metallic-paint'
import { siteConfig } from '@/config/site'
import { announceZeroRevealed } from '@/lib/intro'

import { ZERO_PAINT, ZERO_TILT } from './page-backdrop.constants'
import { usePageBackdrop } from './use-page-backdrop'
import { useZeroTilt } from './use-zero-tilt'

/**
 * O 0 de metal da R0 Soft, um só para a página inteira: nasce na logo do hero (é ele que faz a abertura) e viaja de
 * seção em seção até o rodapé (`use-page-backdrop.ts`), com um brilho lima atrás e outro, mais calmo, do lado oposto.
 * Fica fixo atrás do conteúdo e não recebe clique; na abertura e no contato, passa para a frente. Com o mouse em cima,
 * inclina como um card 3D (`use-zero-tilt.ts`). Decorativo.
 */
export const PageBackdrop = () => {
  const { rootRef } = usePageBackdrop()
  useZeroTilt(rootRef)

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-protected
      data-page-backdrop
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        data-backdrop-counter
        className="invisible absolute top-1/2 left-1/2 size-[min(70svh,80vw)] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-0 blur-[60px] [--glow:color-mix(in_oklch,var(--primary)_14%,transparent)] md:size-[min(70svh,46vw)]"
      />
      <div
        data-backdrop-zero
        style={{ perspective: ZERO_TILT.perspective }}
        className="invisible absolute top-1/2 left-1/2 size-[min(82svh,96vw)] -translate-1/2 [--zero-glow:0] md:size-[min(82svh,52vw)]"
      >
        <div className="absolute inset-[12%] rounded-full bg-glow opacity-[calc(var(--zero-glow)*0.45)] blur-[90px] dark:opacity-[calc(var(--zero-glow)*0.3)]" />
        <div data-zero-tilt className="absolute inset-0">
          <MetallicPaint
            src={siteConfig.markSrc}
            scale={ZERO_PAINT.scale}
            rotation={ZERO_PAINT.rotation}
            revealMs={ZERO_PAINT.revealMs}
            onRevealed={announceZeroRevealed}
          />
        </div>
      </div>
    </div>
  )
}
