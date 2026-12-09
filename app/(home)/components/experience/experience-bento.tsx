'use client'

import type { ReactNode } from 'react'

import { useExperienceMotion } from './use-experience-motion'

/** A grade do bento, com a entrada dos desenhos (`use-experience-motion.ts`). Os cards descem prontos do servidor. */
export const ExperienceBento = ({ children }: { children: ReactNode }) => {
  const { bentoRef } = useExperienceMotion()

  return (
    <div ref={bentoRef} className="mt-14 lg:mt-20">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">{children}</ul>
    </div>
  )
}
