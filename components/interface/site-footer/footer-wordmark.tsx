'use client'

import { useFooterWordmark } from './use-footer-wordmark'

/** A marca em tamanho de cartaz, de ponta a ponta do rodapé. Decorativa: o nome já está no logo e nos direitos. */
export const FooterWordmark = () => {
  const { wordmarkRef } = useFooterWordmark()

  return (
    <p
      ref={wordmarkRef}
      aria-hidden
      className="font-display text-[clamp(4.5rem,0.5rem+26vw,17.5rem)] leading-[0.82] font-semibold tracking-[-0.06em] whitespace-nowrap select-none"
    >
      <span>R0</span> <span className="text-muted-foreground/45">Soft</span>
    </p>
  )
}
