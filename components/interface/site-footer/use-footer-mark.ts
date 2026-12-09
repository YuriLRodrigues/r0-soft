'use client'

import { useEffect, useRef, useState } from 'react'

/** Distância da tela em que a logo do rodapé começa a ser preparada, para já estar pronta quando aparecer. */
const PREPARE_MARGIN = '800px 0px'

/**
 * Só monta o metal do rodapé quando ele está perto de aparecer: o canvas WebGL e o preparo da forma não pesam no
 * carregamento da página. Depois de montado, fica (o próprio motor para fora da tela).
 */
export const useFooterMark = () => {
  const markRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const mark = markRef.current
    if (!mark) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: PREPARE_MARGIN },
    )
    observer.observe(mark)
    return () => observer.disconnect()
  }, [])

  return { markRef, near }
}
