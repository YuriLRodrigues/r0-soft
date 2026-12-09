import Link from 'next/link'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { buttonVariants, type ButtonVariantProps } from './button'

type ButtonLinkProps = ComponentProps<typeof Link> &
  ButtonVariantProps & {
    /** Abre em nova aba; o texto do leitor de tela avisa (`newTabLabel`). */
    external?: boolean
    newTabLabel?: string
  }

/** Link com cara de botão. Leva a outro lugar; ação na própria página é o `Button`. */
export const ButtonLink = ({
  className,
  variant,
  size,
  external,
  newTabLabel,
  href,
  children,
  ...props
}: ButtonLinkProps) => {
  const classes = cn(buttonVariants({ variant, size }), className)
  if (external) {
    return (
      <a href={String(href)} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        {newTabLabel && <span className="sr-only"> {newTabLabel}</span>}
      </a>
    )
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  )
}
