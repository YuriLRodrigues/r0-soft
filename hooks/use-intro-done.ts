'use client'

import { useSyncExternalStore } from 'react'

import { getIntroState } from '@/lib/intro'

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-intro'] })
  return () => observer.disconnect()
}

const getSnapshot = () => getIntroState() !== 'play'

/** No servidor, a abertura ainda não acabou: quem depende dela espera a hidratação para decidir. */
const getServerSnapshot = () => false

/**
 * Se a abertura do hero já acabou (ou nem teve), lido do `data-intro` do `<html>` (`lib/intro.ts`). Para o que só
 * deve aparecer ou se mexer depois dela: o traço da logo, o botão de contato.
 */
export const useIntroDone = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
