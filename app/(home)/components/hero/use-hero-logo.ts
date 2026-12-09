'use client'

import { useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { gsap, useGSAP } from '@/lib/gsap'
import { clearIntro, finishIntro, getIntroState, ZERO_REVEALED_EVENT } from '@/lib/intro'
import { lockScroll, unlockScroll } from '@/lib/scroll-lock'

import { INTRO } from './hero.constants'

/**
 * A abertura do hero (quando o `<html>` chega com `data-intro="play"`). O que se move é o lugar da logo
 * (`data-zero-home`); o 0 de metal do fundo copia a posição dele a cada quadro.
 *
 * Na abertura, o lugar começa no meio da tela, maior, com a página travada e a cortina por cima. Quando o metal acaba
 * de se formar (o aviso `ZERO_REVEALED_EVENT`), a cortina sai, o texto do hero entra e o lugar desliza para o hero. Se
 * o metal não vier (WebGL lento ou ausente), desce mesmo assim em `INTRO.safetySeconds`.
 */
export const useHeroLogo = () => {
  const reduced = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const stage = stageRef.current
      if (!stage) return

      const intro = getIntroState()
      // A abertura já terminou pelo script (o JavaScript chegou tarde): só espera a cortina sair e limpa.
      if (intro === 'done') {
        const settle = gsap.delayedCall(INTRO.settleSeconds, clearIntro)
        return () => void settle.kill()
      }
      if (intro !== 'play') return

      lockScroll()
      const rect = stage.getBoundingClientRect()
      const size = Math.min(window.innerWidth * INTRO.maxViewportWidth, window.innerHeight * INTRO.maxViewportHeight)
      gsap.set(stage, {
        x: window.innerWidth / 2 - (rect.left + rect.width / 2),
        y: window.innerHeight / 2 - (rect.top + rect.height / 2),
        scale: size / rect.width,
      })

      let landed = false
      const land = () => {
        if (landed) return
        landed = true
        finishIntro()
        gsap.to(stage, {
          x: 0,
          y: 0,
          scale: 1,
          duration: INTRO.landSeconds,
          ease: 'expo.inOut',
          onComplete: () => {
            unlockScroll()
            clearIntro()
          },
        })
      }
      const onRevealed = () => void gsap.delayedCall(INTRO.holdSeconds, land)
      window.addEventListener(ZERO_REVEALED_EVENT, onRevealed, { once: true })
      const safety = gsap.delayedCall(INTRO.safetySeconds, land)

      return () => {
        safety.kill()
        window.removeEventListener(ZERO_REVEALED_EVENT, onRevealed)
        if (!landed) unlockScroll()
      }
    },
    { dependencies: [reduced] },
  )

  return { stageRef }
}
