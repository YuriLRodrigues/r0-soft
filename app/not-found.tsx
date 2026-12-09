import type { Metadata } from 'next'

import { ArrowLeft } from 'lucide-react'

import { ButtonLink } from '@/components/ui/button-link'
import { StatusScreen } from '@/components/ui/status-screen'
import { getDictionary } from '@/lib/i18n'

const copy = getDictionary().notFound

export const metadata: Metadata = { title: copy.title, robots: { index: false } }

const NotFound = () => (
  <StatusScreen
    eyebrow={copy.eyebrow}
    title={copy.title}
    description={copy.description}
    actions={
      <ButtonLink href="/" size="lg">
        <ArrowLeft aria-hidden />
        {copy.cta}
      </ButtonLink>
    }
  />
)

export default NotFound
