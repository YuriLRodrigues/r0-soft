@AGENTS.md

# R0 Soft: site da empresa

Site de apresentação da R0 Soft, a empresa de desenvolvimento de software do Yuri Leite Rodrigues: o que ela entrega
(landing pages, dashboards, agendamentos, sistemas sob medida, integrações e hospedagem), o tempo de mercado, como um
projeto anda, quem está por trás e o contato. Uma página só (`/`), estática, sem back-end, login ou banco. O contato é
por e-mail (`mailto:`), WhatsApp e LinkedIn, também no botão flutuante do canto (o `ContactDock`).

O fio da página é o 0 de metal da logo (WebGL): um só, preso ao fundo (`PageBackdrop`), que nasce no hero, passa de
seção em seção atrás dos cards de vidro, atravessa até o lima do contato e pousa no rodapé. Abaixo de 1024px, não
viaja: fica de fundo, parado na borda direita, e o rodapé desenha o seu.

## Stack

| Peça                     | Versão           | Para quê                                                                             |
| ------------------------ | ---------------- | ------------------------------------------------------------------------------------ |
| Next.js (App Router)     | 16.5.1           | Página estática com `revalidate` de um dia, metadata, OG e sitemap                   |
| React                    | 19.3.1           |                                                                                      |
| TypeScript               | 6.0.3            | Não suba para a 7 sem conferir o `eslint-config-next`                                |
| Tailwind CSS             | 4.3.5            | Via `@tailwindcss/turbopack` (regra no `next.config.ts`, sem PostCSS)                |
| GSAP + `@gsap/react`     | 3.15.1 / 2.1.2   | ScrollTrigger (o 0 do fundo, parallax, linha do processo, faixa), SplitText (rodapé) |
| Motion                   | 15.0.2           | Menu (`layoutId`), botão de contato e copiar e-mail, `MotionConfig` do layout        |
| Lenis                    | 1.3.30           | Rolagem suave, no relógio do GSAP                                                    |
| next-themes              | 0.4.6            | Tema escuro (padrão) e claro, pela classe `dark` no `<html>`                         |
| Zod                      | 4.6.7            | Contrato das variáveis de ambiente (`env/schema.ts`)                                 |
| lucide-react             | 1.89.0           | Ícones (as marcas GitHub e LinkedIn ficam em `components/ui/brand-icons`)            |
| class-variance-authority | 0.7.1            | Variantes de botão                                                                   |
| Vitest                   | 5.1.2            | Testes da lógica pura e do conteúdo                                                  |
| ESLint / Prettier        | 10.16.0 / 3.10.2 | Lint (jsx-a11y como erro) e formatação (com a ordem das classes Tailwind)            |
| Husky / lint-staged      | 9.1.7 / 17.7.0   | `pre-commit` (lint + prettier nos arquivos do commit)                                |
| commitlint               | 21.3.0           | `commit-msg` (Conventional Commits)                                                  |

Node 24 ou mais novo. Versões exatas (`.npmrc` com `save-exact=true`). As fontes (Bricolage Grotesque, Geist e Geist
Mono) vêm do `next/font/google`, baixadas no build e servidas do próprio domínio.

## Comandos

```bash
npm run dev          # desenvolvimento em http://localhost:3000
npm run build        # build de produção
npm run start        # serve o build
npm run lint         # ESLint
npm run typecheck    # next typegen + tsc --noEmit
npm run test         # Vitest
npm run check        # lint + typecheck + test (rode antes de commitar)
npm run fix          # eslint --fix + prettier --write .
```

No app do Claude, o servidor de prévia é o `r0-soft` do `.claude/launch.json`, na porta 3010.

## Inegociáveis

1. **Named export e arrow function.** `export const X = () => …` em `components/`, `lib/`, `hooks/`, `content/`,
   `config/`, `env/` e `app/**/components/`. `export default` só nas convenções do App Router (`page`, `layout`,
   `sitemap`, `opengraph-image`…) e nas configs. O lint barra.
2. **Pasta por funcionalidade.** Componente com mais de uma parte ganha pasta: `index.ts`, a view, `use-*.ts` com o
   estado ou a animação, `*.constants.ts` e `<feature>-<parte>.tsx`. Um componente por arquivo. Ver
   [docs/patterns/estrutura.md](docs/patterns/estrutura.md).
3. **Server Component por padrão.** `'use client'` só na ilha que precisa (o hook de animação, o botão de copiar), e o
   conteúdo desce pronto do servidor por `children` ou prop (`ExperienceBento`, `ParallaxGroup`).
4. **GSAP só por `@/lib/gsap`.** É lá que os plugins são registrados; importar `gsap` direto do pacote é barrado no
   lint. Animação dentro de `useGSAP`, com `scope` e a limpeza automática dele.
5. **Movimento reduzido só pelo projeto.** A mídia é lida só em `lib/reduced-motion.ts`; nos componentes,
   `useReducedMotion` de `@/hooks/use-reduced-motion`. Com movimento reduzido, nada se move sozinho e o conteúdo nasce
   no estado final (o servidor já renderiza o estado final). Ver [movimento.md](docs/patterns/movimento.md).
6. **O que se move sozinho por mais de 5 segundos para quando a pessoa quer.** A faixa de sistemas para com o
   ponteiro em cima, com o foco num item e fora da tela, e nem corre com movimento reduzido. Sem botão de pausa, por
   decisão do Yuri (09/12/2026). Loop novo nasce com o mesmo comportamento.
7. **Hook que devolve ref é desestruturado.** `const { trackRef, hold, release } = useSystemsMarquee()`, nunca
   `marquee.hold`.
8. **Cor e duração só por token.** Cores no `:root`/`.dark` do `globals.css`, durações e curvas na escala do
   transitions.dev (`--duration-*`, `--ease-smooth-out`). Nenhuma cor mágica nas telas. Ver
   [tokens-e-estilo.md](docs/patterns/tokens-e-estilo.md).
9. **Texto da tela no dicionário.** Nenhuma frase solta em componente: tudo em `content/locales/pt-br.ts`, tipado por
   `Dictionary`. Frase com só a primeira letra maiúscula (fora nomes próprios). Ver
   [textos-e-idiomas.md](docs/patterns/textos-e-idiomas.md).
10. **Número com fonte.** Anos de mercado, sistemas, usuários: só o que o currículo e o LinkedIn comprovam
    (`content/stats.ts`). Os anos se calculam sozinhos a partir de `siteConfig.careerStart`.
11. **Env só público e com padrão.** Hoje só `PUBLIC_SITE_URL`, validada em `env/schema.ts` e lida no servidor
    (`env/server.ts`, `server-only`). Segredo não entra neste projeto.
12. **Nomes em inglês, tela e comentários em português.** Identificadores, âncoras (`#solutions`) e arquivos em inglês.
13. **Conventional Commits em português.** `feat(home): 0 do fundo entre as seções`. Escopo em kebab-case (`home`,
    `ui`, `seo`, `content`, `motion`, `deps`).

## Estrutura

```
app/
  (home)/              a home: page.tsx e components/<seção>/ (hero, systems-marquee, solutions, experience,
                       process, about, contact)
  layout.tsx           metadata, tema, MotionConfig, cabeçalho, rodapé, Lenis
  globals.css          tokens, @theme, utilitários (@utility), keyframes
  fonts.ts             next/font
  not-found.tsx, error.tsx, robots.ts, sitemap.ts, manifest.ts, opengraph-image.tsx, icon.svg
components/
  ui/                  peças sem estado: Button, ButtonLink, Container, SectionHeading, Eyebrow, TagList, AppFrame,
                       StatusScreen, a marca (r0-brand: R0Wordmark e R0Symbol), SkipLink, JsonLd, brand-icons
  interface/           peças com comportamento: page-backdrop (o 0 do fundo), metallic-paint (o metal em WebGL),
                       opening-panel, site-header, site-footer, contact-dock, r0-logo, theme-toggle, dot-grid,
                       spotlight-card, animated-number, parallax-group, reveal, image-guard, smooth-scroll,
                       theme-provider, motion-provider
config/                site.ts (nome, contato, links, início da carreira), navigation.ts (seções e âncoras)
content/               locales/ (dicionário e tipo), stats.ts (números)
lib/                   gsap, i18n, intro, experience, json-ld, reduced-motion, scroll-lock, security-headers, enter,
                       utils
hooks/                 use-reduced-motion, use-narrow-screen, use-intro-done, use-active-section
env/                   schema.ts (zod) e server.ts
public/                foto, currículo em PDF, marca (brand/)
scripts/brand/         outlines.py: gera os contornos da marca, o favicon e a máscara do metal
docs/patterns/         padrões do projeto
docs/deploy/           guia de deploy: hospedagem, backends e bancos, domínio, CI/CD, primeiro deploy
.github/workflows/     ci.yml: npm ci, check e build em todo PR e na main
```

## Onde mexer no conteúdo

- Todo texto da tela, os títulos, as soluções, os passos e o botão de contato: `content/locales/pt-br.ts`.
- Números da experiência: `content/stats.ts` (o texto de cada um está no dicionário, em `experience.stats`).
- E-mail, WhatsApp, LinkedIn, GitHub, portfólio, currículo e foto: `config/site.ts`. O número do WhatsApp ainda é de
  exemplo. O PDF do currículo e a foto ficam em `public/`.
- Seções do menu: `config/navigation.ts`.

`lib/i18n.test.ts` confere o dicionário (rótulos das seções, tamanho da descrição, primeira letra maiúscula) e
`lib/json-ld.test.ts`, os dados estruturados: rode `npm run test` depois de editar.

## Padrões

- [docs/patterns/README.md](docs/patterns/README.md): índice
- [estrutura.md](docs/patterns/estrutura.md): pastas, nomes de arquivo, Server e Client Components
- [movimento.md](docs/patterns/movimento.md): GSAP, Lenis, Motion, tokens, movimento reduzido e pausa
- [tokens-e-estilo.md](docs/patterns/tokens-e-estilo.md): paleta grafite e lima, tipografia, superfícies, botões
- [acessibilidade.md](docs/patterns/acessibilidade.md)
- [seo.md](docs/patterns/seo.md): metadata, Open Graph, JSON-LD, sitemap, robots, cabeçalhos
- [textos-e-idiomas.md](docs/patterns/textos-e-idiomas.md): dicionário, `fill` e como abrir outro idioma

## O que vem do template de incentivo e da Vortex, e o que fica para depois

Vem igual: a pasta por funcionalidade, os named exports, o lint (jsx-a11y, ordem de import, arrow functions, GSAP e
movimento reduzido barrados fora do lugar), o Prettier, o husky com lint-staged e commitlint, a env validada por zod
com `server-only`, os cabeçalhos de segurança, o `SkipLink`, os tokens em `:root`/`.dark` e o texto em
`primary-ink`.

Fica de fora enquanto o site não tiver dados nem login (e entra como no template quando tiver):

- **Formulário de contato:** `react-hook-form` + zod no cliente e de novo no servidor, numa Server Action ou rota da
  API, com proteção contra robô e o envio por um provedor de e-mail. A chave do provedor entra na env como segredo.
- **API para divulgar os trabalhos:** o front fala com ela só por um client gerado do OpenAPI (Orval, como no
  template; nunca editado à mão), com cache por `revalidate` ou tags. A seção de projetos volta com ela, e o tipo do
  projeto vira o contrato.
- **Login:** só se houver área restrita. Aí entram a sessão em cookie com nome próprio, as permissões por tela e os
  cabeçalhos com `frame-ancestors` do template.
