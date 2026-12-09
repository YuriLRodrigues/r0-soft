import type { MetadataRoute } from 'next'

import { siteConfig } from '@/config/site'
import { DEFAULT_LOCALE, getDictionary } from '@/lib/i18n'

const copy = getDictionary()

const manifest = (): MetadataRoute.Manifest => ({
  name: copy.meta.title,
  short_name: siteConfig.name,
  description: copy.meta.description,
  lang: DEFAULT_LOCALE,
  start_url: '/',
  display: 'standalone',
  background_color: siteConfig.themeColor.dark,
  theme_color: siteConfig.themeColor.dark,
  icons: [
    { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
  ],
})

export default manifest
