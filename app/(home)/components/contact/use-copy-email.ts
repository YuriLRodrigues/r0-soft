'use client'

import { useEffect, useRef, useState } from 'react'

/** Quanto tempo o botão fica em "E-mail copiado" antes de voltar. */
const COPIED_MS = 2200

/**
 * Copia o e-mail para a área de transferência e marca `copied` por um instante. Sem permissão de clipboard (ou num
 * navegador antigo), não faz nada: o e-mail continua escrito na tela para copiar à mão.
 */
export const useCopyEmail = (email: string) => {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      return
    }
    setCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), COPIED_MS)
  }

  return { copied, copy }
}
