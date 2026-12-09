'use client'

import { useEffect, useState } from 'react'

/**
 * A seção que ocupa o meio da tela agora, para o menu marcar o link (`aria-current`). Lê só as seções da lista; fora
 * delas (o hero), nenhuma fica marcada.
 */
export const useActiveSection = (ids: readonly string[]) => {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((section) => section !== null)
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setActive((current) => (isIntersecting ? target.id : current === target.id ? null : current))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [ids])

  return active
}
