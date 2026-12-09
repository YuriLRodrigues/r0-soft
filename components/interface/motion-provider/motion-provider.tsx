'use client'

import type { ReactNode } from 'react'

import { MotionConfig } from 'motion/react'

/** Com movimento reduzido no aparelho, o Motion troca deslocamentos por troca direta (a opacidade continua). */
export const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
)
