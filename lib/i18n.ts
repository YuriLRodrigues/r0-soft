import { ptBR } from '@/content/locales/pt-br'
import type { Dictionary } from '@/content/locales/types'

/**
 * Idiomas do site. Hoje só o português; para abrir inglês ou espanhol, crie `content/locales/en.ts` (o tipo
 * `Dictionary` acusa o que faltar), some aqui e leve a rota para `app/[locale]/`. Ver docs/patterns/textos-e-idiomas.md.
 */
export const LOCALES = ['pt-BR'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'pt-BR'

const DICTIONARIES: Record<Locale, Dictionary> = { 'pt-BR': ptBR }

/** Locale do Open Graph (`pt_BR`), no formato que o Facebook e o WhatsApp leem. */
export const OG_LOCALES: Record<Locale, string> = { 'pt-BR': 'pt_BR' }

export const getDictionary = (locale: Locale = DEFAULT_LOCALE) => DICTIONARIES[locale]

/** Preenche as lacunas `{nome}` de um texto. Lacuna sem valor fica como está, para aparecer na revisão. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
