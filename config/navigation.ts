/**
 * Seções da home, na ordem da página. O id é a âncora do link (`/#solutions`), em inglês como toda rota; o rótulo
 * de cada uma está no dicionário (`nav.items`).
 */
export const SECTION_IDS = ['solutions', 'experience', 'process', 'projects', 'about', 'contact'] as const

export type SectionId = (typeof SECTION_IDS)[number]

/** Seções que aparecem no menu do topo (o contato vira o botão de destaque). */
export const NAV_SECTION_IDS = ['solutions', 'process', 'projects', 'about'] as const satisfies readonly SectionId[]

export const sectionHref = (id: SectionId) => `/#${id}`
