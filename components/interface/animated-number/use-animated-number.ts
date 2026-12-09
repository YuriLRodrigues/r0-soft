'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'

/**
 * Conta de 0 até o valor quando o número entra na tela, uma vez. Escreve no `textContent` por ref, sem re-render a
 * cada quadro. Com movimento reduzido (e antes de o JavaScript rodar), o valor final já está lá.
 */
export const useAnimatedNumber = (value: number) => {
  const reduced = useReducedMotion()
  const numberRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const element = numberRef.current
      if (reduced || !element) return
      const counter = { current: 0 }
      element.textContent = '0'
      gsap.to(counter, {
        current: value,
        duration: 1.6,
        ease: 'power3.out',
        onUpdate: () => {
          element.textContent = String(Math.round(counter.current))
        },
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      })
    },
    { scope: numberRef, dependencies: [reduced, value] },
  )

  return { numberRef }
}
