'use client'

import { useCallback, useEffect, useRef } from 'react'

import { SECTION_IDS } from '@/config/navigation'
import { useActiveSection } from '@/hooks/use-active-section'
import { useIntroDone } from '@/hooks/use-intro-done'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'

import { LOGO_DRAW } from './r0-logo.constants'

const NO_SECTIONS: readonly string[] = []

/**
 * A logo viva: a barra entre "r0" e "soft" se desenha de baixo para cima quando a página abre (depois da abertura do
 * hero), de novo quando o ponteiro passa por cima e, com `followSections`, a cada seção nova que chega ao meio da tela;
 * o "soft" entra junto na primeira vez. São gestos curtos, nunca um laço. Com movimento reduzido, a marca já nasce inteira.
 */
export const useR0Logo = ({ followSections = false }: { followSections?: boolean } = {}) => {
  const reduced = useReducedMotion()
  const introDone = useIntroDone()
  const logoRef = useRef<HTMLSpanElement>(null)
  const active = useActiveSection(followSections ? SECTION_IDS : NO_SECTIONS)

  useGSAP(
    () => {
      if (reduced || !logoRef.current) return
      gsap.set('[data-brand-slash]', { strokeDasharray: LOGO_DRAW.dash, strokeDashoffset: LOGO_DRAW.hidden })
      gsap.set('[data-brand-word]', { autoAlpha: 0, x: LOGO_DRAW.wordShift })
      if (!introDone) return
      gsap.to('[data-brand-slash]', {
        strokeDashoffset: 0,
        duration: LOGO_DRAW.firstSeconds,
        delay: LOGO_DRAW.firstDelay,
        ease: 'expo.inOut',
      })
      gsap.to('[data-brand-word]', {
        autoAlpha: 1,
        x: 0,
        duration: LOGO_DRAW.firstSeconds,
        delay: LOGO_DRAW.firstDelay + 0.2,
        ease: 'expo.out',
      })
    },
    { scope: logoRef, dependencies: [reduced, introDone] },
  )

  const draw = useCallback(() => {
    const slash = logoRef.current?.querySelector('[data-brand-slash]')
    if (reduced || !introDone || !slash) return
    gsap.fromTo(
      slash,
      { strokeDashoffset: LOGO_DRAW.hidden },
      { strokeDashoffset: 0, duration: LOGO_DRAW.redrawSeconds, ease: 'expo.inOut', overwrite: true },
    )
  }, [reduced, introDone])

  useEffect(() => {
    if (active) draw()
  }, [active, draw])

  return { logoRef, onPointerEnter: draw }
}
