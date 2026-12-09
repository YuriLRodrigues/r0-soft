'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'

/**
 * O "R0 Soft" gigante nasce só no contorno e se preenche da esquerda para a direita no ritmo do scroll. Termina no fim
 * da página (`end: 'max'`), porque a palavra fica no pé e nunca chega ao alto da tela. Com movimento reduzido (e no
 * HTML do servidor), já está preenchida.
 */
export const useFooterWordmark = () => {
  const reduced = useReducedMotion()
  const wordmarkRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const wordmark = wordmarkRef.current
      if (reduced || !wordmark) return
      gsap.fromTo(
        '[data-wordmark-fill]',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: wordmark, start: 'top bottom', end: 'max', scrub: 0.6 },
        },
      )
    },
    { scope: wordmarkRef, dependencies: [reduced] },
  )

  return { wordmarkRef }
}
