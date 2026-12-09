import { ArrowUpRight } from 'lucide-react'

import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import type { Dictionary } from '@/content/locales/types'

import { AboutPhoto } from './about-photo'
import { ABOUT_LINKS } from './about.constants'

type AboutProps = {
  copy: Dictionary['about']
  newTabLabel: string
}

/** Quem está por trás da R0 Soft: a foto, a história curta e o "Saiba mais sobre mim" (portfólio, currículo, redes). */
export const About = ({ copy, newTabLabel }: AboutProps) => (
  <section id="about" aria-labelledby="about-title" className="py-(--section-space)">
    <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-24">
      <AboutPhoto alt={copy.photoAlt} role={copy.role} />

      <div>
        <SectionHeading id="about-title" eyebrow={copy.eyebrow} title={copy.title} />
        <div className="mt-8 grid max-w-2xl gap-5 leading-relaxed text-pretty text-muted-foreground">
          {copy.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'lead text-foreground' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <h3 className="mt-12 eyebrow text-muted-foreground">{copy.linksTitle}</h3>
        <ul className="mt-4 grid border-t border-border sm:grid-cols-2 sm:gap-x-8">
          {ABOUT_LINKS.map(({ id, href, icon: Icon }) => (
            <li key={id} className="border-b border-border">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex min-h-14 items-center gap-3 py-3 font-medium transition-colors duration-(--duration-fast) hover:text-primary-ink"
              >
                <Icon
                  aria-hidden
                  className="size-4.5 shrink-0 text-muted-foreground transition-colors group-hover/link:text-primary-ink"
                />
                {copy.links[id]}
                <span className="sr-only"> {newTabLabel}</span>
                <ArrowUpRight
                  aria-hidden
                  className="ml-auto size-4 text-muted-foreground transition-transform duration-(--duration-fast) group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-primary-ink"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
)
