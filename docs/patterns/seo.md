# SEO

## Metadata

- `app/layout.tsx`: `metadataBase` vindo de `PUBLIC_SITE_URL`, título com `template` (`%s · R0 Soft`), descrição,
  palavras-chave, autor, Open Graph (`pt_BR`) e Twitter (`summary_large_image`). Tudo sai do dicionário (`meta`).
- `app/(home)/page.tsx`: `alternates.canonical: '/'`. Página nova declara o próprio canonical.
- 404 com `robots: { index: false }`.
- A descrição tem de 70 a 160 caracteres (o `lib/i18n.test.ts` confere).

## Imagens e ícones

- `app/opengraph-image.tsx`: a prévia do link (1200x630), gerada no build com o título e os fatos do hero.
- `app/icon.svg`: o símbolo "r0_", com o cursor em lima, num quadrado grafite, gerado por
  `scripts/brand/outlines.py`. `app/manifest.ts` aponta para ele. O `apple-icon.tsx` (o mesmo símbolo) e a
  `opengraph-image.tsx` ("r0/soft") desenham com os contornos de `R0_BRAND` (`components/ui/r0-brand`).

## Dados estruturados

`lib/json-ld.ts` monta um `@graph` com a empresa (`Organization`), o fundador (`Person`, com `sameAs` para LinkedIn,
GitHub e portfólio) e o site (`WebSite`), ligados por `@id`. Entra na home pelo `JsonLd`, que escapa o `<`.
`lib/json-ld.test.ts` confere as ligações e os endereços absolutos.

## Rastreamento

- `app/robots.ts`: tudo liberado, com `sitemap` e `host` vindos da env.
- `app/sitemap.ts`: a home. Rota nova entra aqui.

## Cabeçalhos

`lib/security-headers.ts` (com teste), aplicados pelo `next.config.ts` em toda resposta: HSTS, `nosniff`,
`Referrer-Policy`, `Permissions-Policy` (câmera, microfone e localização desligados), `frame-ancestors 'none'` e
`X-Frame-Options: DENY`. Sem `X-Powered-By`.

## Desempenho

- Página estática, refeita uma vez por dia (`revalidate = 86400`), para os anos de mercado e o ano do rodapé virarem
  sozinhos.
- Fontes do `next/font`, servidas do próprio domínio. Imagens pelo `next/image` (AVIF e WebP, `sizes` em cada uma).
- O fundo de pontos é WebGL2 e para quando a aba fica oculta.
