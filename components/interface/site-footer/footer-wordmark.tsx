'use client'

import { R0_BRAND, R0Wordmark } from '@/components/ui/r0-brand'

import { useFooterWordmark } from './use-footer-wordmark'

/**
 * A marca em tamanho de cartaz, de ponta a ponta do rodapé: os mesmos contornos da logo (`R0Wordmark`), primeiro só
 * no fio e depois preenchidos da esquerda para a direita no ritmo do scroll. Como é desenho e não texto, ocupa a
 * largura exata da coluna em qualquer tela. Decorativa: o nome já está no logo e nos direitos.
 */
export const FooterWordmark = () => {
  const { wordmarkRef } = useFooterWordmark()

  return (
    <div ref={wordmarkRef} aria-hidden className="relative select-none">
      <svg viewBox={R0_BRAND.viewBox} className="block h-auto w-full overflow-visible">
        <g fill="none" strokeWidth={1.5} className="stroke-border-strong">
          <path d={R0_BRAND.r} vectorEffect="non-scaling-stroke" />
          <path d={R0_BRAND.zero} vectorEffect="non-scaling-stroke" />
          <path d={R0_BRAND.slashGlyph} vectorEffect="non-scaling-stroke" />
          <path d={R0_BRAND.soft} vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <div data-wordmark-fill className="absolute inset-0 text-foreground">
        <R0Wordmark className="block h-auto w-full" />
      </div>
    </div>
  )
}
