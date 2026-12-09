import type { Metadata } from 'next'

import { JsonLd } from '@/components/ui/json-ld'
import { getStats } from '@/content/stats'
import { env } from '@/env/server'
import { getDictionary } from '@/lib/i18n'
import { buildHomeJsonLd } from '@/lib/json-ld'

import { About } from './components/about'
import { Contact } from './components/contact'
import { Experience } from './components/experience'
import { Hero } from './components/hero'
import { Process } from './components/process'
import { Solutions } from './components/solutions'
import { SOLUTION_ORDER } from './components/solutions/solutions.constants'
import { SystemsMarquee } from './components/systems-marquee'
import { SYSTEM_ORDER } from './components/systems-marquee/systems-marquee.constants'

export const metadata: Metadata = { alternates: { canonical: '/' } }

/** A página é estática; refaz uma vez por dia para os anos de mercado e o ano do rodapé virarem sozinhos. */
export const revalidate = 86400

const HomePage = () => {
  const copy = getDictionary()
  const stats = getStats(new Date())
  const jsonLd = buildHomeJsonLd({
    siteUrl: env.PUBLIC_SITE_URL,
    meta: copy.meta,
    role: copy.about.role,
    services: SOLUTION_ORDER.map((id) => copy.solutions.items[id]),
    systems: SYSTEM_ORDER.map((id) => copy.systems.items[id]),
    catalogName: copy.solutions.title,
  })

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero copy={copy.hero} years={stats.years} />
      <SystemsMarquee copy={copy.systems} />
      <Solutions copy={copy.solutions} />
      <Experience copy={copy.experience} stats={stats} />
      <Process copy={copy.process} />
      <About copy={copy.about} newTabLabel={copy.common.newTab} />
      <Contact copy={copy.contact} newTabLabel={copy.common.newTab} />
    </>
  )
}

export default HomePage
