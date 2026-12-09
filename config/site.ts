/**
 * Identidade da R0 Soft: o que não muda de idioma (nome, contato, links, início de carreira). Texto de tela fica no
 * dicionário (`content/locales/`); endereço do site vem da env (`PUBLIC_SITE_URL`).
 */
export const siteConfig = {
  name: 'R0 Soft',
  /** O 0 da marca em SVG (gerado por `scripts/brand/outlines.py`), que o Metallic Paint transforma em metal. */
  markSrc: '/brand/r0-mark.svg',
  founder: {
    name: 'Yuri Leite Rodrigues',
    photo: '/images/yuri-leite-rodrigues.png',
  },
  contact: {
    email: 'rodriguesyuri.dev@gmail.com',
    /** WhatsApp com DDI e DDD, só números. NÚMERO DE EXEMPLO: trocar pelo real antes de publicar. */
    whatsapp: '5511900000000',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/yuri-leite-rodrigues/',
    github: 'https://github.com/YuriLRodrigues',
    portfolio: 'https://yurilrodrigues.github.io/portfolio-v3/',
    resume: '/curriculo-yuri-leite-rodrigues.pdf',
  },
  /** Primeiro emprego como desenvolvedor (Dinheirow, jan. de 2024): base da conta dos anos de mercado. */
  careerStart: { year: 2024, month: 1 },
  /** Cor da barra do navegador em cada tema (o fundo da página, `--background` do `globals.css`). */
  themeColor: { light: '#f3f3ee', dark: '#0e0f11' },
} as const
