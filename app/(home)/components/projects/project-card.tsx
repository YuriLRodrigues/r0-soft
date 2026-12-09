import Image from 'next/image'

import { ArrowUpRight } from 'lucide-react'

import { GithubIcon } from '@/components/ui/brand-icons'
import { TagList } from '@/components/ui/tag-list'
import type { Dictionary } from '@/content/locales/types'
import type { Project } from '@/content/projects'

type ProjectCardProps = {
  project: Project
  copy: Dictionary['projects']['items'][Project['id']]
  repoCta: string
  newTabLabel: string
}

/**
 * Um projeto aberto: capa com parallax dentro da moldura (presa à esquerda, onde as capas têm o título), nome, resumo
 * e stack. O card inteiro é clicável pelo link do nome (o `after:` estica a área), e o "Ver no GitHub" é só visual: o
 * leitor de tela ouve um link só, com o nome.
 */
export const ProjectCard = ({ project, copy, repoCta, newTabLabel }: ProjectCardProps) => (
  <li className="group relative surface-card p-3 transition-[translate,border-color] duration-(--duration-fast) ease-smooth-out hover:-translate-y-0.5 hover:border-border-strong">
    <div className="relative aspect-video overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] bg-surface-2">
      <div className="absolute inset-0 transition-transform duration-(--duration-very-slow) ease-smooth-out group-hover:scale-[1.03]">
        <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
          <Image
            src={project.image}
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 46vw, 92vw"
            className="object-cover object-left-top"
          />
        </div>
      </div>
    </div>

    <div className="grid gap-3 px-3 pt-6 pb-4">
      <p className="font-mono text-xs text-muted-foreground">
        {project.year} · {copy.tagline}
      </p>
      <h3 className="display-md">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 after:rounded-(--radius-card) focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
        >
          {copy.name}
          <span className="sr-only"> {newTabLabel}</span>
        </a>
      </h3>
      <p className="leading-relaxed text-pretty text-muted-foreground">{copy.description}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <TagList items={project.stack} />
        <span
          aria-hidden
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-ink transition-transform duration-(--duration-fast) group-hover:translate-x-0.5"
        >
          <GithubIcon className="size-4" />
          {repoCta}
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </div>
  </li>
)
