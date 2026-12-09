# R0 Soft

Site da R0 Soft: software sob medida, do banco de dados ao deploy. Uma página em Next.js 16 com o 0 de metal da logo
(WebGL) viajando entre as seções, animações em GSAP, tema escuro e claro, SEO completo e pronta para outros idiomas.

## Rodar

```bash
npm install
cp .env.example .env.local   # opcional: só PUBLIC_SITE_URL, que já tem padrão
npm run dev                  # http://localhost:3000
```

Node 24 ou mais novo.

## Antes de commitar

```bash
npm run check   # lint + typecheck + testes
npm run build   # confere o build de produção
```

O `pre-commit` roda o lint e o Prettier nos arquivos do commit, e o `commit-msg` confere o Conventional Commits em
português (`feat(home): …`).

## Onde está cada coisa

- Textos da tela: `content/locales/pt-br.ts`
- Números e contatos (e-mail, WhatsApp, LinkedIn): `content/stats.ts`, `config/site.ts`
- Seções da home: `app/(home)/components/`
- Tokens de cor, tipografia e movimento: `app/globals.css`
- Padrões do projeto: [CLAUDE.md](CLAUDE.md) e [docs/patterns/](docs/patterns/README.md)

## Publicar

Em produção, defina `PUBLIC_SITE_URL` com o domínio (sem barra no fim): ele vai no canonical, no sitemap, no robots,
no Open Graph e nos dados estruturados. O site é estático e roda em qualquer hospedagem de Next.js.

O guia de deploy (hospedagem, domínio, CI/CD e o passo a passo do primeiro deploy) está em
[docs/deploy/](docs/deploy/README.md). O CI (`.github/workflows/ci.yml`) roda `npm run check` e `npm run build` em
todo PR e na `main`.
