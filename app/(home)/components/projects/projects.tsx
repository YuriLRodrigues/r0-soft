import { ArrowUpRight } from 'lucide-react'

import { ParallaxGroup } from '@/components/interface/parallax-group'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { siteConfig } from '@/config/site'
import type { Dictionary } from '@/content/locales/types'
import { PROJECTS } from '@/content/projects'

import { ProjectCard } from './project-card'

type ProjectsProps = {
  copy: Dictionary['projects']
  newTabLabel: string
}

/** Projetos abertos no GitHub, em grade 2x2, e o caminho para o portfólio completo. */
export const Projects = ({ copy, newTabLabel }: ProjectsProps) => (
  <section id="projects" aria-labelledby="projects-title" className="py-(--section-space)">
    <Container>
      <SectionHeading
        id="projects-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        layout="split"
      />
      <ParallaxGroup>
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              copy={copy.items[project.id]}
              repoCta={copy.repoCta}
              newTabLabel={newTabLabel}
            />
          ))}
        </ul>
      </ParallaxGroup>
      <div className="mt-12 flex justify-center">
        <ButtonLink href={siteConfig.links.portfolio} external newTabLabel={newTabLabel} variant="outline" size="lg">
          {copy.cta}
          <ArrowUpRight aria-hidden className="size-4" />
        </ButtonLink>
      </div>
    </Container>
  </section>
)
