'use client'

import type Lenis from 'lenis'

/**
 * Trava da rolagem da página (menu do celular aberto, abertura do hero). O Lenis registra a instância aqui ao montar;
 * se a trava já estava ligada (a abertura liga antes de o Lenis montar), ele nasce parado. Sem Lenis (movimento
 * reduzido), a trava é só o `overflow` do documento.
 */
let lenis: Lenis | null = null
let locked = false

export const registerLenis = (instance: Lenis | null) => {
  lenis = instance
  if (locked) lenis?.stop()
}

export const lockScroll = () => {
  locked = true
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export const unlockScroll = () => {
  locked = false
  document.documentElement.style.overflow = ''
  lenis?.start()
}
