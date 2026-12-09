import type { SectionId } from '@/config/navigation'

/**
 * Forma do dicionário de textos do site. Todo idioma novo (`en.ts`, `es.ts`) implementa este tipo inteiro, e o
 * TypeScript acusa a chave que faltar. Lacunas como `{years}` são preenchidas pelo `fill` de `lib/i18n.ts`.
 */
/** Os tipos de sistema da faixa abaixo do hero, na ordem de `SYSTEM_ORDER`. */
export type SystemId =
  | 'site'
  | 'landing'
  | 'scheduling'
  | 'store'
  | 'menu'
  | 'dashboard'
  | 'stock'
  | 'finance'
  | 'crm'
  | 'quotes'
  | 'clientPortal'
  | 'members'
  | 'clinic'
  | 'billing'
  | 'loyalty'
  | 'reports'

export type SolutionId = 'landing' | 'dashboards' | 'scheduling' | 'custom' | 'integrations' | 'hosting'

export type StatId = 'years' | 'systems' | 'users' | 'launch'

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
    /** As três etiquetas em volta da logo (as frentes de trabalho). */
    orbit: string[]
    /** A legenda da cortina da abertura. */
    intro: string
  }
  systems: {
    label: string
    items: Record<SystemId, string>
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
    /** O caminho no card dos anos: de onde veio a experiência, em ordem. */
    track: { label: string; stops: { when: string; what: string }[] }
  }
  process: {
    eyebrow: string
    title: string
    description: string
    steps: { title: string; description: string; deliverable: string }[]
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
  /** O botão flutuante de contato, no canto de baixo: abre WhatsApp, e-mail e LinkedIn. */
  contactDock: {
    open: string
    close: string
    title: string
    whatsapp: string
    whatsappHint: string
    /** A mensagem que já vem escrita no WhatsApp. */
    whatsappMessage: string
    email: string
    linkedin: string
  }
  footer: {
    /** O fecho do rodapé: o que quer dizer o nome, ao lado do pouso do 0 de metal. */
    brand: {
      eyebrow: string
      nameLead: string
      /** O fim da frase, em lima. */
      nameAccent: string
      description: string
    }
    tagline: string
    /** Título (e nome do `<nav>`) da coluna das seções. */
    sectionsTitle: string
    /** Título da coluna dos contatos (e-mail, WhatsApp, LinkedIn). */
    contactTitle: string
    /** Título da coluna dos links de fora (GitHub, portfólio, currículo). */
    elsewhereTitle: string
    /** Com `{year}`. */
    rights: string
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
