'use client'

import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/** `true` depois que a página rolou um pouco: o topo ganha o vidro e a borda. No servidor, `false`. */
export const useHeaderScrolled = () =>
  useSyncExternalStore(
    subscribe,
    () => window.scrollY > 8,
    () => false,
  )
