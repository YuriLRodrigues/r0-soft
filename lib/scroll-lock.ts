'use client'

import type Lenis from 'lenis'

/**
 * Trava da rolagem da página (menu do celular aberto). O Lenis registra a instância aqui ao montar; sem ele (movimento
 * reduzido), a trava é só o `overflow` do documento.
 */
let lenis: Lenis | null = null

export const registerLenis = (instance: Lenis | null) => {
  lenis = instance
}

export const lockScroll = () => {
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export const unlockScroll = () => {
  document.documentElement.style.overflow = ''
  lenis?.start()
}
