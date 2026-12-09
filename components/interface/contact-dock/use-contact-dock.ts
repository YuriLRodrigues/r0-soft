'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { useIntroDone } from '@/hooks/use-intro-done'

/**
 * O estado do botão de contato: aberto ou fechado, e se já pode aparecer (`ready`, depois da abertura do hero). Fecha
 * com Esc (devolvendo o foco ao botão) e com um clique fora.
 */
export const useContactDock = () => {
  const ready = useIntroDone()
  const [open, setOpen] = useState(false)
  const dockRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    const onPointer = (event: PointerEvent) => {
      if (!dockRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const toggle = useCallback(() => setOpen((current) => !current), [])

  return { open, ready, toggle, dockRef, buttonRef }
}
