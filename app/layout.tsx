import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { ContactDock } from '@/components/interface/contact-dock'
import { ImageGuard } from '@/components/interface/image-guard'
import { MotionProvider } from '@/components/interface/motion-provider'
import { PageBackdrop } from '@/components/interface/page-backdrop'
import { SiteFooter } from '@/components/interface/site-footer'
import { SiteHeader } from '@/components/interface/site-header'
import { SmoothScroll } from '@/components/interface/smooth-scroll'
import { ThemeProvider } from '@/components/interface/theme-provider'
import { MAIN_CONTENT_ID, SkipLink } from '@/components/ui/skip-link'
import { siteConfig } from '@/config/site'
import { env } from '@/env/server'
import { DEFAULT_LOCALE, getDictionary, OG_LOCALES } from '@/lib/i18n'

import { fontVariables } from './fonts'
import './globals.css'

const copy = getDictionary()

export const metadata: Metadata = {
  metadataBase: new URL(env.PUBLIC_SITE_URL),
  title: { default: copy.meta.title, template: `%s · ${siteConfig.name}` },
  description: copy.meta.description,
  keywords: copy.meta.keywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder.name, url: siteConfig.links.portfolio }],
  creator: siteConfig.founder.name,
  openGraph: {
    type: 'website',
    locale: OG_LOCALES[DEFAULT_LOCALE],
    siteName: siteConfig.name,
    url: '/',
    title: copy.meta.title,
    description: copy.meta.description,
  },
  twitter: { card: 'summary_large_image', title: copy.meta.title, description: copy.meta.description },
  formatDetection: { telephone: false, email: false, address: false },
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
}

/** A barra do navegador acompanha o tema padrão (o escuro). */
export const viewport: Viewport = {
  themeColor: siteConfig.themeColor.dark,
  colorScheme: 'dark light',
}

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
  <html lang={DEFAULT_LOCALE} suppressHydrationWarning className={fontVariables}>
    <body>
      <ThemeProvider>
        <MotionProvider>
          <SkipLink label={copy.common.skipToContent} />
          <SiteHeader nav={copy.nav} common={copy.common} />
          <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter
            copy={copy.footer}
            nav={copy.nav}
            links={copy.about.links}
            contact={copy.contactDock}
            emailSubject={copy.contact.emailSubject}
            newTabLabel={copy.common.newTab}
            year={new Date().getFullYear()}
          />
          <SmoothScroll />
          <ImageGuard />
          <PageBackdrop />
          <ContactDock
            copy={copy.contactDock}
            newTabLabel={copy.common.newTab}
            emailSubject={copy.contact.emailSubject}
          />
        </MotionProvider>
      </ThemeProvider>
    </body>
  </html>
)

export default RootLayout
