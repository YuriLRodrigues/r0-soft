import { describe, expect, it } from 'vitest'

import { siteConfig } from '@/config/site'
import { getDictionary } from '@/lib/i18n'

import { buildHomeJsonLd } from './json-ld'

const copy = getDictionary()
const jsonLd = buildHomeJsonLd({
  siteUrl: 'https://r0soft.com.br',
  meta: copy.meta,
  role: copy.about.role,
  services: [{ title: 'Landing pages e sites', description: 'Site rápido, que aparece no Google.' }],
  systems: ['Agendamento online'],
  catalogName: 'O que a R0 Soft entrega',
})
const byType = (type: string) => jsonLd['@graph'].find((node) => node['@type'] === type)

describe('buildHomeJsonLd', () => {
  it('liga a empresa ao fundador e o fundador à empresa pelo @id', () => {
    const organization = byType('Organization')
    const person = byType('Person')
    expect(organization?.founder).toEqual({ '@id': person?.['@id'] })
    expect(person && 'worksFor' in person && person.worksFor).toEqual({ '@id': organization?.['@id'] })
  })

  it('aponta o fundador para o LinkedIn, o GitHub e o portfólio', () => {
    const person = byType('Person')
    expect(person && 'sameAs' in person && person.sameAs).toEqual(
      expect.arrayContaining([siteConfig.links.linkedin, siteConfig.links.github, siteConfig.links.portfolio]),
    )
  })

  it('põe cada solução no catálogo como serviço da empresa', () => {
    const organization = byType('Organization')
    const catalog = organization && 'hasOfferCatalog' in organization ? organization.hasOfferCatalog : undefined
    expect(catalog?.itemListElement).toEqual([
      expect.objectContaining({
        itemOffered: expect.objectContaining({
          '@type': 'Service',
          name: 'Landing pages e sites',
          provider: { '@id': organization?.['@id'] },
        }),
      }),
    ])
  })

  it('liga a página ao site e à empresa', () => {
    const page = byType('WebPage')
    expect(page && 'isPartOf' in page && page.isPartOf).toEqual({ '@id': byType('WebSite')?.['@id'] })
    expect(page && 'about' in page && page.about).toEqual({ '@id': byType('Organization')?.['@id'] })
  })

  it('usa endereços absolutos, sem barra dobrada', () => {
    const serialized = JSON.stringify(jsonLd)
    expect(serialized).toContain('"https://r0soft.com.br/#organization"')
    expect(serialized).not.toMatch(/[^:]\/\//)
  })
})
