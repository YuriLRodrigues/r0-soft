'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/** Altura da tela em que a linha "chega": o passo acende quando o topo dele passa por aqui. */
const READ_LINE = 'top 62%'

/**
 * A linha lima do processo se preenche no ritmo do scroll e cada passo acende quando ela chega nele. Sem pin: a
 * página rola normal. Com movimento reduzido (e antes do JavaScript), a linha já está cheia e os passos, acesos.
 */
export const useProcessProgress = () => {
  const reduced = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      const list = listRef.current
      if (reduced || !list) return
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]')

      gsap.fromTo(
        '[data-progress-fill]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: READ_LINE, end: 'bottom 62%', scrub: 0.4 } },
      )

      for (const step of steps) {
        step.dataset.active = 'false'
        ScrollTrigger.create({
          trigger: step,
          start: READ_LINE,
          onEnter: () => {
            step.dataset.active = 'true'
          },
          onLeaveBack: () => {
            step.dataset.active = 'false'
          },
        })
      }

      return () => {
        for (const step of steps) step.dataset.active = 'true'
      }
    },
    { scope: listRef, dependencies: [reduced] },
  )

  return { listRef }
}
