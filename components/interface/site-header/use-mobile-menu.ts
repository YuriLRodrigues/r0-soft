'use client'

import { useRef, useState } from 'react'

import { lockScroll, unlockScroll } from '@/lib/scroll-lock'

/**
 * Menu do celular no `<dialog>` nativo: o `showModal` prende o foco dentro, o Esc fecha e o resto da página fica
 * inerte. Aberto, a página não rola (o Lenis para junto).
 */
export const useMobileMenu = () => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const open = () => {
    dialogRef.current?.showModal()
    lockScroll()
    setIsOpen(true)
  }

  const close = () => dialogRef.current?.close()

  /** O `close` do `<dialog>` vem do botão, do Esc ou de um link: em todos, a página volta a rolar. */
  const handleClose = () => {
    unlockScroll()
    setIsOpen(false)
  }

  return { dialogRef, isOpen, open, close, handleClose }
}
