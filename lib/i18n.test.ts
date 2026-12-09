import { describe, expect, it } from 'vitest'

import { SECTION_IDS } from '@/config/navigation'

import { fill, getDictionary, LOCALES } from './i18n'

describe('fill', () => {
  it('troca cada lacuna pelo valor', () => {
    expect(fill('{years} anos de mercado', { years: 3 })).toBe('3 anos de mercado')
    expect(fill('© {year} R0 Soft', { year: 2026 })).toBe('© 2026 R0 Soft')
  })

  it('deixa a lacuna sem valor à vista', () => {
    expect(fill('{years} anos e {months} meses', { years: 3 })).toBe('3 anos e {months} meses')
  })
})

describe.each(LOCALES)('dicionário %s', (locale) => {
  const dictionary = getDictionary(locale)

  it('tem rótulo para toda seção da home', () => {
    for (const id of SECTION_IDS) expect(dictionary.nav.labels[id].trim()).not.toBe('')
  })

  it('mantém a descrição do Google entre 70 e 160 caracteres', () => {
    expect(dictionary.meta.description.length).toBeGreaterThanOrEqual(70)
    expect(dictionary.meta.description.length).toBeLessThanOrEqual(160)
  })

  it('começa todo texto de tela com maiúscula ou número', () => {
    const openers = [
      dictionary.hero.eyebrow,
      dictionary.hero.titleLead,
      dictionary.hero.primaryCta,
      dictionary.hero.secondaryCta,
      dictionary.solutions.title,
      dictionary.process.title,
      dictionary.projects.title,
      dictionary.about.title,
      dictionary.contact.title,
      ...Object.values(dictionary.solutions.items).map((item) => item.title),
      ...dictionary.process.steps.map((step) => step.title),
    ]
    for (const text of openers) expect(text).toMatch(/^[\p{Lu}\d]/u)
  })
})
