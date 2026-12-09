'use client'

import { type RefObject } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'

import { ZERO_TILT } from './page-backdrop.constants'

/**
 * Inclina o 0 com o mouse em cima, como um card 3D: o lado sob o ponteiro afunda e o metal cresce um pouco. O fundo
 * não recebe clique (`pointer-events: none`), então o "em cima" é calculado pela posição do ponteiro dentro da elipse
 * do anel. Só com mouse; com movimento reduzido, nada.
 */
export const useZeroTilt = (rootRef: RefObject<HTMLDivElement | null>) => {
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const tilt = rootRef.current?.querySelector<HTMLElement>('[data-zero-tilt]')
      if (reduced || !tilt) return
      const { seconds, maxDegrees, hoverScale, hit } = ZERO_TILT
      const options = { duration: seconds, ease: 'power3.out' }
      const toRotateX = gsap.quickTo(tilt, 'rotationX', options)
      const toRotateY = gsap.quickTo(tilt, 'rotationY', options)
      const toScale = gsap.quickTo(tilt, 'scale', options)
      let over = false

      const rest = () => {
        if (!over) return
        over = false
        toRotateX(0)
        toRotateY(0)
        toScale(1)
      }

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return
        const box = tilt.getBoundingClientRect()
        const dx = (event.clientX - (box.left + box.width / 2)) / box.width
        const dy = (event.clientY - (box.top + box.height / 2)) / box.height
        const inside = (dx / hit.rx) ** 2 + (dy / hit.ry) ** 2 <= 1
        if (!inside || getComputedStyle(tilt).visibility === 'hidden') {
          rest()
          return
        }
        over = true
        toRotateY((dx / hit.rx) * maxDegrees)
        toRotateX((-dy / hit.ry) * maxDegrees)
        toScale(hoverScale)
      }

      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', rest)
      return () => {
        window.removeEventListener('pointermove', onMove)
        document.documentElement.removeEventListener('pointerleave', rest)
      }
    },
    { dependencies: [reduced] },
  )
}
