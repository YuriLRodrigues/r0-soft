import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'

type JsonLdInput = {
  /** Endereço do site sem a barra do fim (`env.PUBLIC_SITE_URL`). */
  siteUrl: string
  meta: Dictionary['meta']
  role: string
  /** O que a R0 Soft faz (`knowsAbout`): os títulos das soluções. */
  services: string[]
}

/**
 * Dados estruturados da home (schema.org), num `@graph` só: a empresa, o fundador e o site, ligados por `@id`. É o
 * que o Google usa no painel de conhecimento e o que liga a R0 Soft ao LinkedIn e ao GitHub do Yuri (`sameAs`).
 */
export const buildHomeJsonLd = ({ siteUrl, meta, role, services }: JsonLdInput) => {
  const organizationId = `${siteUrl}/#organization`
  const founderId = `${siteUrl}/#founder`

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
        email: siteConfig.contact.email,
        founder: { '@id': founderId },
        knowsAbout: services,
        areaServed: { '@type': 'Country', name: 'Brasil' },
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
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: siteConfig.name,
        inLanguage: 'pt-BR',
        publisher: { '@id': organizationId },
      },
    ],
  }
}
