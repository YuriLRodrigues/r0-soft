'use client'

import { useSyncExternalStore } from 'react'

/** Abaixo do `lg` do Tailwind (1024px): celular e tablet em pé, onde as seções empilham. */
export const NARROW_SCREEN_QUERY = '(max-width: 1023px)'

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(NARROW_SCREEN_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

const isNarrowScreen = () => window.matchMedia(NARROW_SCREEN_QUERY).matches

/**
 * `true` em tela estreita (abaixo de 1024px), acompanhando a tela girada ou redimensionada. No servidor e na
 * hidratação vale `false`.
 */
export const useNarrowScreen = () => useSyncExternalStore(subscribe, isNarrowScreen, () => false)
