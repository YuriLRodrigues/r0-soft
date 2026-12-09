'use client'

import { useTheme } from 'next-themes'
import type { MouseEvent } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'

type Theme = 'light' | 'dark'

/** Raio que cobre a janela inteira a partir do ponto do clique (o círculo da troca de tema). */
const coverRadius = (x: number, y: number) =>
  Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

/**
 * Troca o tema. Onde há View Transitions, o tema novo abre num círculo a partir do botão; com movimento reduzido ou
 * sem a API, troca direto. A classe vai ao `<html>` na hora (o print da transição precisa dela), e o `setTheme`
 * guarda a escolha.
 */
export const useThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme()
  const reduced = useReducedMotion()

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = resolvedTheme === 'light' ? 'dark' : 'light'
    const apply = () => {
      const root = document.documentElement
      root.classList.toggle('dark', next === 'dark')
      root.style.colorScheme = next
      setTheme(next)
    }

    if (reduced || typeof document.startViewTransition !== 'function') {
      apply()
      return
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const transition = document.startViewTransition(apply)
    void transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${coverRadius(x, y)}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  return { toggle }
}
