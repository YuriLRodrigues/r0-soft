'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'

/**
 * As letras do "R0 Soft" gigante sobem de dentro de uma máscara no ritmo do scroll, uma depois da outra, enquanto o
 * rodapé entra. Terminam no fim da página (`end: 'max'`), porque a palavra fica no pé e nunca chega ao alto da tela.
 * O `autoSplit` refaz a divisão quando a fonte carrega ou a largura muda. Com movimento reduzido, já está inteira.
 */
export const useFooterWordmark = () => {
  const reduced = useReducedMotion()
  const wordmarkRef = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      const wordmark = wordmarkRef.current
      if (reduced || !wordmark) return
      SplitText.create(wordmark, {
        type: 'words,chars',
        mask: 'chars',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 105,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: { trigger: wordmark, start: 'top bottom', end: 'max', scrub: 0.6 },
          }),
      })
    },
    { scope: wordmarkRef, dependencies: [reduced] },
  )

  return { wordmarkRef }
}
