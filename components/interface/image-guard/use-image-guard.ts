'use client'

import { useEffect } from 'react'

import { PROTECTED_SELECTOR } from './image-guard.constants'

const isProtected = (target: EventTarget | null) =>
  target instanceof Element && target.closest(PROTECTED_SELECTOR) !== null

/**
 * Desliga, só sobre as imagens, o menu do botão direito ("Salvar imagem como…") e o arrastar para fora da página. O
 * resto da página (texto, links) segue com o menu normal. Não impede print de tela nem o DevTools: é um desestímulo.
 */
export const useImageGuard = () => {
  useEffect(() => {
    const block = (event: Event) => {
      if (isProtected(event.target)) event.preventDefault()
    }
    document.addEventListener('contextmenu', block)
    document.addEventListener('dragstart', block)
    return () => {
      document.removeEventListener('contextmenu', block)
      document.removeEventListener('dragstart', block)
    }
  }, [])
}
