import type { ProjectId } from '@/content/locales/types'

/**
 * Projetos abertos da seção "Projetos": só o que não é texto (repositório, capa, stack). Nome, resumo e o texto
 * alternativo da capa estão no dicionário (`projects.items`). Capas em `public/projects/`, 16:10.
 */
export type Project = {
  id: ProjectId
  year: string
  repoUrl: string
  image: string
  stack: string[]
}

export const PROJECTS: Project[] = [
  {
    id: 'turboRepoTemplate',
    year: '2026',
    repoUrl: 'https://github.com/YuriLRodrigues/turbo-repo-template',
    image: '/projects/turbo-repo-template.png',
    stack: ['Turborepo', 'NestJS', 'Next.js', 'Drizzle'],
  },
  {
    id: 'fullstackTemplates',
    year: '2026',
    repoUrl: 'https://github.com/YuriLRodrigues/nestjs-drizzle-clean-architecture',
    image: '/projects/nestjs-drizzle.png',
    stack: ['NestJS', 'Drizzle', 'Orval', 'Playwright'],
  },
  {
    id: 'nitroHub',
    year: '2026',
    repoUrl: 'https://github.com/YuriLRodrigues/nitro-hub',
    image: '/projects/nitro-hub.png',
    stack: ['C#', '.NET', 'Next.js', 'GitHub Actions'],
  },
  {
    id: 'workoutTracker',
    year: '2025',
    repoUrl: 'https://github.com/YuriLRodrigues/workout-tracker',
    image: '/projects/workout-tracker.png',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Kubb'],
  },
]
