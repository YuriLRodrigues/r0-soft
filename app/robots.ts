import type { MetadataRoute } from 'next'

import { env } from '@/env/server'

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/' },
  sitemap: `${env.PUBLIC_SITE_URL}/sitemap.xml`,
  host: env.PUBLIC_SITE_URL,
})

export default robots
