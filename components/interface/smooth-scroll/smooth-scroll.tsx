'use client'

import { useEffect } from 'react'

import Lenis from 'lenis'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { registerLenis } from '@/lib/scroll-lock'

/**
 * Rolagem suave (Lenis) no ritmo do GSAP: um relógio só para a rolagem e para as animações presas ao scroll. Com
 * movimento reduzido, a rolagem é a nativa do navegador.
 */
export const SmoothScroll = () => {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -80 },
    })
    registerLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const onTick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(onTick)
      registerLenis(null)
      lenis.destroy()
    }
  }, [reduced])

  return null
}
