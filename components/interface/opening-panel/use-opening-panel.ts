'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

import { OPENING } from './opening-panel.constants'

/**
 * A abertura do painel no ritmo do scroll (`clip-path` da fresta ao retângulo), o giro da marca ao fundo, se houver
 * (`data-opening-mark`) e a subida do conteúdo (`data-opening-item`), uma vez, em sequência. Com movimento reduzido,
 * nada disso roda e o painel fica como o servidor mandou: aberto.
 */
export const useOpeningPanel = () => {
  const reduced = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const panel = panelRef.current
      if (reduced || !panel) return

      gsap.fromTo(
        panel,
        { clipPath: OPENING.closed },
        {
          clipPath: OPENING.open,
          ease: 'none',
          scrollTrigger: { trigger: panel, start: OPENING.start, end: OPENING.end, scrub: OPENING.scrub },
        },
      )

      const mark = panel.querySelector('[data-opening-mark]')
      if (mark)
        gsap.fromTo(
          mark,
          { rotate: -28, scale: 0.82 },
          {
            rotate: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: OPENING.start, end: 'bottom top', scrub: OPENING.scrub },
          },
        )

      const items = gsap.utils.toArray<HTMLElement>('[data-opening-item]', panel)
      if (!items.length) return
      gsap.set(items, { autoAlpha: 0, y: OPENING.itemsRise })
      ScrollTrigger.create({
        trigger: panel,
        start: OPENING.itemsStart,
        once: true,
        onEnter: () =>
          void gsap.to(items, {
            autoAlpha: 1,
            y: 0,
            duration: OPENING.itemsSeconds,
            ease: 'expo.out',
            stagger: OPENING.itemsStagger,
          }),
      })
    },
    { scope: panelRef, dependencies: [reduced] },
  )

  return { panelRef }
}
