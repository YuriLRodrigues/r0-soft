import type { ComponentProps } from 'react'

import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/**
 * Botões do site: um par só (o `primary` em lima e o `outline`), mais o `ghost` dos controles do topo. O `ButtonLink`
 * usa as mesmas variantes quando o clique leva a outro lugar. No hover o botão sobe 1px; no clique, afunda.
 */
export const buttonVariants = cva(
  'group/button inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[translate,scale,background-color,border-color,color,box-shadow] duration-(--duration-fast) ease-smooth-out select-none hover:-translate-y-px focus-visible:outline-offset-4 active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4.5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-[0_10px_36px_-14px] shadow-glow hover:shadow-[0_16px_44px_-12px] hover:shadow-glow',
        outline:
          'border border-border-strong bg-transparent text-foreground hover:border-foreground/40 hover:bg-foreground/5',
        ghost: 'text-foreground hover:bg-foreground/8',
        /** Sobre fundo lima (o painel de contato): o par primary/outline com as cores trocadas. */
        inverse: 'bg-primary-foreground text-primary hover:bg-primary-foreground/88',
        inverseOutline:
          'border border-primary-foreground/25 text-primary-foreground hover:border-primary-foreground/55 hover:bg-primary-foreground/6',
      },
      size: {
        sm: 'min-h-10 px-4 text-sm',
        md: 'px-5 text-[0.95rem]',
        lg: 'min-h-13 px-6 text-base',
        icon: 'size-11 rounded-full p-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>

type ButtonProps = ComponentProps<'button'> & ButtonVariantProps

export const Button = ({ className, variant, size, type = 'button', ...props }: ButtonProps) => (
  <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
)
