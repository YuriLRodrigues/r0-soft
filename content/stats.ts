import { siteConfig } from '@/config/site'
import type { StatId } from '@/content/locales/types'
import { yearsSince } from '@/lib/experience'

/**
 * Números da seção de experiência e do hero. Só o número mora aqui; o texto de cada um está no dicionário
 * (`experience.stats`). Todos vêm do currículo e do LinkedIn do Yuri: número novo só com fonte.
 */
export const getStats = (now: Date): Record<StatId, number> => ({
  years: yearsSince(siteConfig.careerStart, now),
  systems: 10,
  users: 21,
  launch: 10,
})

export const STAT_ORDER: StatId[] = ['years', 'systems', 'users', 'launch']
