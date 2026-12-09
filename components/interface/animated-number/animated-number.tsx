'use client'

import { useAnimatedNumber } from './use-animated-number'

/** Número que corre de 0 até o valor ao aparecer. Decorativo: quem lê a frase inteira é o `sr-only` ao lado. */
export const AnimatedNumber = ({ value, className }: { value: number; className?: string }) => {
  const { numberRef } = useAnimatedNumber(value)

  return (
    <span ref={numberRef} className={className}>
      {value}
    </span>
  )
}
