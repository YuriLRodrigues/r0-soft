'use client'

import type { PointerEvent } from 'react'

/**
 * Leva a posição do ponteiro ao card (`--spot-x`/`--spot-y`) e acende a luz (`--spot-on`). O desenho é da utility
 * `spotlight` do `globals.css`; aqui só as variáveis, sem re-render.
 */
export const useSpotlight = () => {
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    const { left, top } = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${event.clientX - left}px`)
    card.style.setProperty('--spot-y', `${event.clientY - top}px`)
  }

  const onPointerEnter = (event: PointerEvent<HTMLElement>) => event.currentTarget.style.setProperty('--spot-on', '1')

  const onPointerLeave = (event: PointerEvent<HTMLElement>) => event.currentTarget.style.setProperty('--spot-on', '0')

  return { onPointerMove, onPointerEnter, onPointerLeave }
}
