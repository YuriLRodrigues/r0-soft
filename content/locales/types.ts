import type { SectionId } from '@/config/navigation'

/**
 * Forma do dicionário de textos do site. Todo idioma novo (`en.ts`, `es.ts`) implementa este tipo inteiro, e o
 * TypeScript acusa a chave que faltar. Lacunas como `{years}` são preenchidas pelo `fill` de `lib/i18n.ts`.
 */
export type SolutionId = 'landing' | 'dashboards' | 'scheduling' | 'custom' | 'integrations' | 'hosting'

export type StatId = 'years' | 'systems' | 'users' | 'launch'

export type ProjectId = 'turboRepoTemplate' | 'fullstackTemplates' | 'nitroHub' | 'workoutTracker'

type Labeled = { label: string; value: string }

export type Dictionary = {
  meta: {
    title: string
    description: string
    keywords: string[]
  }
  common: {
    skipToContent: string
    openMenu: string
    closeMenu: string
    themeToDark: string
    themeToLight: string
    pauseAnimation: string
    resumeAnimation: string
    newTab: string
  }
  nav: {
    ariaLabel: string
    home: string
    labels: Record<SectionId, string>
    cta: string
  }
  hero: {
    eyebrow: string
    titleLead: string
    titleAccent: string
    description: string
    primaryCta: string
    secondaryCta: string
    /** Fato da primeira tela, com `{years}`. */
    facts: string[]
    visual: {
      dashboard: { title: string; period: string; chart: string; metrics: Labeled[]; days: string[] }
      agenda: { title: string; slots: { time: string; name: string; status: string }[] }
      landing: { title: string; url: string; metrics: Labeled[] }
      toast: string
    }
  }
  stack: {
    label: string
    items: string[]
  }
  solutions: {
    eyebrow: string
    title: string
    description: string
    items: Record<SolutionId, { title: string; description: string; tags: string[] }>
  }
  experience: {
    eyebrow: string
    /** Título com `{years}`. */
    title: string
    description: string
    stats: Record<StatId, { prefix?: string; suffix?: string; label: string; detail: string; spoken: string }>
  }
  process: {
    eyebrow: string
    title: string
    description: string
    steps: { title: string; description: string; deliverable: string }[]
  }
  projects: {
    eyebrow: string
    title: string
    description: string
    cta: string
    repoCta: string
    items: Record<ProjectId, { name: string; tagline: string; description: string; imageAlt: string }>
  }
  about: {
    eyebrow: string
    title: string
    role: string
    paragraphs: string[]
    photoAlt: string
    linksTitle: string
    links: { portfolio: string; resume: string; linkedin: string; github: string }
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    emailCta: string
    emailSubject: string
    copyEmail: string
    emailCopied: string
    linkedinCta: string
  }
  footer: {
    tagline: string
    /** Título (e nome do `<nav>`) da coluna das seções. */
    sectionsTitle: string
    /** Título da coluna dos links de fora (e-mail, redes, portfólio). */
    elsewhereTitle: string
    /** Com `{year}`. */
    rights: string
    madeBy: string
    backToTop: string
  }
  notFound: {
    eyebrow: string
    title: string
    description: string
    cta: string
  }
  error: {
    eyebrow: string
    title: string
    description: string
    retry: string
    home: string
    code: string
  }
}
