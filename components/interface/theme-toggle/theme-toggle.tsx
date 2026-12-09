'use client'

import { Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { useThemeToggle } from './use-theme-toggle'

type ThemeToggleProps = {
  labels: { toDark: string; toLight: string }
  className?: string
}

/**
 * Botão de tema. O ícone e o nome lido pelo leitor de tela saem do CSS (`dark:`), então o servidor e o client
 * desenham igual e nada pisca na hidratação.
 */
export const ThemeToggle = ({ labels, className }: ThemeToggleProps) => {
  const { toggle } = useThemeToggle()

  return (
    <Button variant="ghost" size="icon" onClick={toggle} className={cn('relative', className)}>
      <Sun
        aria-hidden
        className="absolute scale-100 rotate-0 opacity-100 blur-none transition-[scale,rotate,opacity,filter] duration-(--duration-fast) ease-smooth-out dark:scale-50 dark:-rotate-90 dark:opacity-0 dark:blur-[2px]"
      />
      <Moon
        aria-hidden
        className="absolute scale-50 rotate-90 opacity-0 blur-[2px] transition-[scale,rotate,opacity,filter] duration-(--duration-fast) ease-smooth-out dark:scale-100 dark:rotate-0 dark:opacity-100 dark:blur-none"
      />
      <span className="sr-only dark:hidden">{labels.toDark}</span>
      <span className="sr-only hidden dark:block">{labels.toLight}</span>
    </Button>
  )
}
