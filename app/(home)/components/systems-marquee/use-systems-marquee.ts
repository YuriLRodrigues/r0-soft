'use client'

import { useEffect, useRef, useState } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

import { MARQUEE_BASE_SECONDS, MARQUEE_MAX_BOOST, MARQUEE_VELOCITY_DIVISOR } from './systems-marquee.constants'

/**
 * Faixa que corre sozinha e acelera com a velocidade do scroll (a ideia do ScrollVelocity do React Bits, com GSAP).
 * Fora da tela ela para, e para também com o ponteiro ou o foco em cima (`hold`/`release`), para ler com calma. Sem
 * botão de pausa, por decisão do Yuri (09/12/2026). Com movimento reduzido, não há animação.
 */
export const useSystemsMarquee = () => {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const inViewRef = useRef(false)
  const pausedRef = useRef(paused)

  useGSAP(
    () => {
      const track = trackRef.current
      if (reduced || !track) return

      const tween = gsap.to(track, { xPercent: -50, duration: MARQUEE_BASE_SECONDS, ease: 'none', repeat: -1 })
      tween.pause()
      tweenRef.current = tween

      const sync = () => (inViewRef.current && !pausedRef.current ? tween.play() : tween.pause())
      // A aceleração sobe na hora com o scroll e volta a 0 devagar; um tween só por vez (`overwrite`).
      const proxy = { boost: 0 }

      ScrollTrigger.create({
        trigger: track,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          inViewRef.current = self.isActive
          sync()
        },
        onUpdate: (self) => {
          const boost = Math.min(Math.abs(self.getVelocity()) / MARQUEE_VELOCITY_DIVISOR, MARQUEE_MAX_BOOST)
          if (boost <= proxy.boost) return
          proxy.boost = boost
          gsap.to(proxy, {
            boost: 0,
            duration: 1.2,
            ease: 'power3.out',
            overwrite: true,
            onUpdate: () => void tween.timeScale(1 + proxy.boost),
          })
        },
      })

      return () => {
        tweenRef.current = null
      }
    },
    { dependencies: [reduced] },
  )

  useEffect(() => {
    pausedRef.current = paused
    const tween = tweenRef.current
    if (!tween) return
    if (paused || !inViewRef.current) tween.pause()
    else tween.play()
  }, [paused])

  const hold = () => setPaused(true)
  const release = () => setPaused(false)

  return { trackRef, hold, release, animated: !reduced }
}
