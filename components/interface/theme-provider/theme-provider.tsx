'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type { ReactNode } from 'react'

/**
 * Tema claro e escuro pela classe `dark` no `<html>` (o `@custom-variant dark` do `globals.css`). O escuro é o padrão
 * da marca; a escolha da pessoa fica no `localStorage` (`theme`).
 */
export const ThemeProvider = ({ children }: { children: ReactNode }) => (
  <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
    {children}
  </NextThemesProvider>
)
