'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'

import { BENTO_MOTION } from './experience.constants'

/**
 * A entrada dos desenhos do bento, uma vez, quando ele chega na tela: a linha do caminho se desenha e as paradas
 * sobem, as luzes dos sistemas acendem, as barras do ranking crescem e os dias do prazo enchem. Com movimento
 * reduzido, tudo já nasce no lugar (o servidor manda o estado final).
 */
export const useExperienceMotion = () => {
  const reduced = useReducedMotion()
  const bentoRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (reduced || !bentoRef.current) return
      const { seconds, stagger } = BENTO_MOTION
      gsap
        .timeline({ scrollTrigger: { trigger: bentoRef.current, start: BENTO_MOTION.start, once: true } })
        .from('[data-track-line]', { scaleX: 0, duration: seconds * 1.6, ease: 'expo.inOut' }, 0)
        .from(
          '[data-track-stop]',
          { autoAlpha: 0, y: 14, duration: seconds, stagger: stagger * 3, ease: 'expo.out' },
          0.2,
        )
        .from('[data-light]', { opacity: 0.12, scale: 0.4, duration: seconds * 0.5, stagger, ease: 'back.out(3)' }, 0.1)
        .from('[data-rank-bar]', { scaleX: 0, duration: seconds * 1.2, stagger: stagger * 1.5, ease: 'expo.out' }, 0.3)
        .from('[data-day]', { scaleY: 0, duration: seconds * 0.45, stagger, ease: 'expo.out' }, 0.4)
    },
    { scope: bentoRef, dependencies: [reduced] },
  )

  return { bentoRef }
}
