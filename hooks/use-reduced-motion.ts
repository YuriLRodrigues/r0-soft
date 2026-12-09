'use client'

import { useSyncExternalStore } from 'react'

import { prefersReducedMotion, subscribeReducedMotion } from '@/lib/reduced-motion'

/**
 * `true` quando o aparelho pede movimento reduzido. No servidor e na hidratação vale `false`: as animações só começam
 * depois de montar, então o primeiro quadro é sempre o estático.
 */
export const useReducedMotion = () => useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false)
