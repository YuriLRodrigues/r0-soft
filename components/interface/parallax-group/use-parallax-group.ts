'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'

/**
 * Parallax de imagem dentro da moldura: cada `[data-parallax]` do grupo desce mais devagar que a página enquanto a
 * moldura (o elemento pai) atravessa a tela. O valor do atributo é o deslocamento em % (padrão 8). A camada precisa
 * sobrar na moldura (`-inset-y-[10%]`) para a borda nunca aparecer. Com movimento reduzido, fica parada.
 */
export const useParallaxGroup = () => {
  const reduced = useReducedMotion()
  const groupRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (reduced || !groupRef.current) return
      for (const layer of gsap.utils.toArray<HTMLElement>('[data-parallax]')) {
        const shift = Number(layer.dataset.parallax) || 8
        gsap.fromTo(
          layer,
          { yPercent: -shift },
          {
            yPercent: shift,
            ease: 'none',
            scrollTrigger: { trigger: layer.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      }
    },
    { scope: groupRef, dependencies: [reduced] },
  )

  return { groupRef }
}
