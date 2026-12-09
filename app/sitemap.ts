import type { MetadataRoute } from 'next'

import { env } from '@/env/server'

/** Uma página por enquanto. Rota nova (um /blog, um /projetos/[slug]) entra aqui. */
const sitemap = (): MetadataRoute.Sitemap => [
  { url: env.PUBLIC_SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
]

export default sitemap
