'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap'

import { REVEAL } from './reveal.constants'

/**
 * Revela o que entra na tela, uma vez: `data-reveal="up"` sobe e aparece (os que entram juntos vão em sequência) e
 * `data-reveal="lines"` sobe linha por linha de dentro de uma máscara. O `autoSplit` refaz as linhas quando a fonte
 * carrega ou a largura muda. Com movimento reduzido, tudo já está no lugar.
 */
export const useReveal = () => {
  const reduced = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (reduced || !root) return

      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]', root).forEach((element) => {
        SplitText.create(element, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: REVEAL.linesSeconds,
              ease: 'expo.out',
              stagger: REVEAL.linesStagger,
              scrollTrigger: { trigger: element, start: REVEAL.start, once: true },
            }),
        })
      })

      const items = gsap.utils.toArray<HTMLElement>('[data-reveal="up"]', root)
      if (!items.length) return
      gsap.set(items, { autoAlpha: 0, y: REVEAL.rise })
      ScrollTrigger.batch(items, {
        start: REVEAL.start,
        once: true,
        onEnter: (batch) =>
          void gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: REVEAL.seconds,
            ease: 'expo.out',
            stagger: REVEAL.stagger,
          }),
      })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  return { rootRef }
}
