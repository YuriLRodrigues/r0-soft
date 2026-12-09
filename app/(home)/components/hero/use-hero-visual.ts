'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'

/**
 * Parallax da composição do hero. Cada camada (`data-depth`) sobe numa velocidade ao rolar e, com mouse, segue o
 * ponteiro de leve. O texto do hero não se move. Com movimento reduzido, tudo fica parado.
 */
export const useHeroVisual = () => {
  const reduced = useReducedMotion()
  const visualRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const visual = visualRef.current
      if (reduced || !visual) return
      const layers = gsap.utils.toArray<HTMLElement>('[data-depth]')

      for (const layer of layers) {
        const depth = Number(layer.dataset.depth)
        gsap.to(layer, {
          yPercent: -depth * 14,
          ease: 'none',
          scrollTrigger: { trigger: visual, start: 'top 30%', end: 'bottom top', scrub: 0.6 },
        })
      }

      if (!window.matchMedia('(pointer: fine)').matches) return
      const movers = layers.map((layer) => ({
        depth: Number(layer.dataset.depth),
        x: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3.out' }),
        y: gsap.quickTo(layer, 'y', { duration: 0.9, ease: 'power3.out' }),
      }))
      const onPointerMove = (event: PointerEvent) => {
        const offsetX = event.clientX / window.innerWidth - 0.5
        const offsetY = event.clientY / window.innerHeight - 0.5
        for (const mover of movers) {
          mover.x(offsetX * mover.depth * 14)
          mover.y(offsetY * mover.depth * 10)
        }
      }
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      return () => window.removeEventListener('pointermove', onPointerMove)
    },
    { scope: visualRef, dependencies: [reduced] },
  )

  return { visualRef }
}
