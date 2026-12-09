import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'

type JsonLdInput = {
  /** Endereço do site sem a barra do fim (`env.PUBLIC_SITE_URL`). */
  siteUrl: string
  meta: Dictionary['meta']
  role: string
  /** As soluções (título e o que entrega): viram o catálogo de serviços (`hasOfferCatalog`). */
  services: { title: string; description: string }[]
  /** Os tipos de sistema da faixa: entram com as soluções no `knowsAbout`. */
  systems: string[]
  /** Nome do catálogo de serviços (o título da seção de soluções). */
  catalogName: string
}

/**
 * Dados estruturados da home (schema.org), num `@graph` só: a empresa com o catálogo de serviços e o contato
 * comercial, o fundador, o site e a própria página, ligados por `@id`. É o que o Google usa no painel de conhecimento
 * e o que liga a R0 Soft ao LinkedIn e ao GitHub do Yuri (`sameAs`).
 */
export const buildHomeJsonLd = ({ siteUrl, meta, role, services, systems, catalogName }: JsonLdInput) => {
  const organizationId = `${siteUrl}/#organization`
  const founderId = `${siteUrl}/#founder`
  const websiteId = `${siteUrl}/#website`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteConfig.name,
        url: siteUrl,
        description: meta.description,
        logo: `${siteUrl}/icon.svg`,
        image: `${siteUrl}/opengraph-image`,
        email: siteConfig.contact.email,
        founder: { '@id': founderId },
        sameAs: [siteConfig.links.linkedin, siteConfig.links.github],
        knowsAbout: [...services.map((service) => service.title), ...systems],
        areaServed: { '@type': 'Country', name: 'Brasil' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: siteConfig.contact.email,
          availableLanguage: ['Portuguese'],
          areaServed: 'BR',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: catalogName,
          itemListElement: services.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
              provider: { '@id': organizationId },
              areaServed: { '@type': 'Country', name: 'Brasil' },
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': founderId,
        name: siteConfig.founder.name,
        jobTitle: role,
        image: `${siteUrl}${siteConfig.founder.photo}`,
        url: siteConfig.links.portfolio,
        sameAs: [siteConfig.links.linkedin, siteConfig.links.github, siteConfig.links.portfolio],
        worksFor: { '@id': organizationId },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: siteConfig.name,
        inLanguage: 'pt-BR',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': websiteId },
        about: { '@id': organizationId },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${siteUrl}/opengraph-image` },
      },
    ],
  }
}
