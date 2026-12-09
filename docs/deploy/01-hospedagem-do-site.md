# 1. Onde hospedar o site (Next.js)

Preços e limites lidos nas páginas oficiais em 09/12/2026. Planos em dólar vêm no cartão com IOF de compra
internacional. As fontes estão no fim.

## O que este site pede da hospedagem

O site é uma página só, mas usa recursos do Next que precisam de um servidor por trás:

| Recurso do projeto                                      | O que a hospedagem precisa fazer                                    |
| ------------------------------------------------------- | ------------------------------------------------------------------- |
| `revalidate = 86400` na home (ISR)                      | Refazer a página uma vez por dia, para os anos de mercado e o ano do rodapé virarem sozinhos |
| `next/image` com AVIF e WebP                            | Otimizar as imagens sob demanda                                     |
| `headers()` no `next.config.ts` (`lib/security-headers.ts`) | Aplicar os cabeçalhos de segurança em toda resposta             |
| `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`        | Gerar os arquivos no build, com o `PUBLIC_SITE_URL` de produção     |

Um `next start` num servidor Node faz tudo isso. As plataformas fazem o mesmo com um **adaptador**, que transforma o
build do Next no formato delas. O Next 16 tem uma API pública de adaptadores: o da Vercel é o verificado pelo time do
Next, e a Netlify e a Cloudflare usam integrações próprias enquanto terminam os delas.

> **Dava para ser 100% estático?** Com `output: 'export'`, o Next gera só HTML, CSS e JS, e qualquer lugar hospeda de
> graça. Mas perde o `revalidate` (vira um build agendado), a otimização de imagem e os cabeçalhos do
> `next.config.ts` (viram um arquivo `_headers`). É uma mudança no projeto; só vale se o resto der errado.

## A regra que decide: uso comercial

A R0 Soft é uma empresa, e o site vende os serviços dela. Isso é **uso comercial**, e alguns planos grátis proíbem:

| Plataforma              | Plano grátis permite uso comercial?                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| Vercel Hobby            | **Não.** Os termos dizem que o Hobby é só para uso pessoal ou não comercial. Comercial exige o Pro |
| Netlify Free            | **Sim.** A Netlify anunciou o Free para "projetos comerciais, sites pessoais" e o que mais for |
| Cloudflare Workers Free | **Sim.** Os termos não restringem, e a Cloudflare diz que o Free também serve a negócios   |
| AWS Amplify Basic       | Não restringe na página de preços                                                          |
| Render Hobby            | A página descreve como "para pessoas construindo projetos pessoais e protótipos", sem regra explícita |

## A comparação

| | Cloudflare Workers + OpenNext | Netlify | Vercel | VPS (`next start`) |
| --- | --- | --- | --- | --- |
| **Grátis** | 100 mil requisições/dia; 10 ms de CPU por requisição; worker de até 3 MiB comprimido; arquivos estáticos grátis e ilimitados | 300 créditos/mês | Hobby, mas **não comercial** | Não existe (a Oracle Always Free é a exceção, sem garantia) |
| **Quando o grátis acaba** | Erro 1027 até virar o dia (00:00 UTC) | **O site sai do ar** até o mês virar | O time é pausado (em geral, 30 dias) | — |
| **Menor pago** | Workers Paid: US$ 5/mês (10 milhões de requisições e 30 milhões de ms de CPU) | Personal: US$ 9/mês (1.000 créditos); Pro: US$ 20/mês (3.000) | Pro: US$ 20/mês por desenvolvedor, com US$ 20 de uso | Hetzner CX23: € 5,99/mês; DigitalOcean 1 GB: US$ 6/mês |
| **Prévia por PR** | Sim (Workers Builds, comentário no PR) | Sim, e a prévia não gasta crédito | Sim | Com Coolify, sim |
| **Next 16** | Pelo OpenNext 1.20 (pede Next 16.4.5 ou mais novo); precisa de configuração | Adaptador próprio, sem configuração | Suporte completo, o adaptador de referência | Completo (`next start`) |
| **Trabalho de manter** | Baixo, depois de configurado | Nenhum | Nenhum | Alto: o servidor é seu |

### Como os créditos da Netlify se gastam

Cada deploy de produção custa 15 créditos; cada GB servido, 20; cada 10 mil requisições, 2; a prévia de PR é de
graça. Com 300 créditos: 8 deploys no mês (120) deixam 180 créditos, uns 8 GB de banda, o que dá alguns milhares de
visitas para uma página como esta. Folga boa para começar, mas com um risco: se um post viralizar ou um robô
insistir, o site **fica fora do ar** até o mês virar. Não dá para pagar o excedente no Free.

### Vercel

É a melhor experiência com Next (a Vercel faz o Next). Para a R0 Soft, só no Pro: US$ 20 por mês por pessoa que faz
deploy, com US$ 20 de uso incluso, que este site não chega a gastar. Compensa quando um cliente paga a hospedagem, ou
quando o projeto usa recursos em que a Vercel sai na frente (Cache Components, Edge Config, Analytics).

### Outras que olhei

- **AWS Amplify (Basic, US$ 0):** 5 vCPU-hora de compute, 100 GB de transferência e 1 milhão de requisições por mês;
  ao acabar, pausa até o mês seguinte. Painel da AWS e cobrança em dólar; compensa se o resto do projeto já está na
  AWS.
- **Firebase App Hosting:** só no plano Blaze (pago por uso, com cartão). Compensa se o projeto já usa Firebase.
- **Render:** o site estático é grátis, mas o Next com servidor vira um web service, que no grátis dorme depois de 15
  minutos e leva cerca de 1 minuto para acordar. Não serve para site de empresa.
- **Deno Deploy, Appwrite Sites:** constam na documentação do Next como integrações, sem verificação do time do Next.

## O teste com este site

Para não recomendar no escuro, montei o OpenNext numa cópia descartável do projeto (fora da pasta do site) e fiz o
build, a medição e uma prévia local. Nada foi publicado e nenhuma conta foi usada.

| O que conferi                                              | Resultado                                                         |
| ---------------------------------------------------------- | ----------------------------------------------------------------- |
| `@opennextjs/cloudflare` 1.20.20 aceita o Next 16.5.1?     | Sim (o pacote pede `next >=16.4.5`)                                |
| O build passa?                                             | Sim. No Windows, o OpenNext avisa que o suporte não é completo; o build oficial roda no Linux da Cloudflare |
| Tamanho do worker                                          | **7,7 MiB, ou 2,0 MiB comprimido**: cabe nos 3 MiB do plano Free   |
| Cabeçalhos de segurança                                    | Todos aparecem (HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`, `X-Frame-Options`) |
| A home sem cache configurado                               | Renderizada **a cada requisição** (`x-nextjs-cache: MISS`), uns 40 a 50 ms cada: passa dos 10 ms de CPU do Free |
| A home com cache no R2 e fila em Durable Object            | Servida do cache (`x-nextjs-cache: HIT`) em toda requisição, sem renderizar de novo. O worker continua com 2,0 MiB |
| `robots.txt` e `sitemap.xml` sem `PUBLIC_SITE_URL` no build | Saem com `http://localhost:3000`: a variável precisa estar no build |
| Os mesmos arquivos com `PUBLIC_SITE_URL` no build          | Saem com o domínio, e o `og:image` aponta para `https://<domínio>/opengraph-image` |
| `next/image`                                               | Funciona pelo binding do Cloudflare Images e entrega AVIF          |
| `npm run lint` com o build do OpenNext na pasta            | Quebra: o ESLint tenta conferir o `.open-next`, que precisa entrar nos `globalIgnores` |

Ou seja: na Cloudflare, o site cabe no grátis **desde que o cache do ISR fique no R2**, com a fila de revalidação num
Durable Object. É a configuração que o próprio OpenNext indica para site com `revalidate`. O passo a passo está no
[capítulo 5](05-primeiro-deploy.md).

As outras peças da Cloudflare que o site usa também cabem no grátis:

- **R2:** 10 GB por mês e 1 milhão de escritas e 10 milhões de leituras. O cache deste site tem 9 arquivos.
- **Cloudflare Images:** 5 mil transformações únicas por mês. Desde julho de 2026, a mesma imagem no mesmo tamanho
  conta uma vez só no mês. O site tem uma foto e as capas dos projetos, em poucos tamanhos: algumas centenas, no
  máximo. Se passar, a imagem nova dá erro 9422 até o mês virar, sem cobrança.
- **Durable Objects com SQLite:** incluídos no plano Free.

## Quando cada uma compensa

- **Cloudflare Workers + OpenNext:** site de empresa, grátis de verdade e com espaço para crescer. Exige configurar o
  adaptador e o cache uma vez. Se um dia o limite de CPU ou de tamanho apertar, o Workers Paid (US$ 5/mês) resolve
  sem mudar nada no código. E a mesma conta já dá o DNS, o e-mail do domínio, o R2 (arquivos), o D1 (banco) e as
  filas para os próximos projetos.
- **Netlify Free:** o caminho mais rápido, sem mudar nenhuma linha do projeto. Compensa para pôr no ar hoje e
  aprender, ou para um site de cliente com pouco tráfego. Fique de olho no painel de créditos.
- **Vercel Pro:** quando alguém paga os US$ 20 por mês (um cliente, um projeto com receita) ou quando o projeto usa
  recursos novos do Next que as outras ainda não acompanham.
- **VPS:** quando já existe uma VPS rodando as APIs (capítulo 2). Aí o site entra no mesmo servidor, pelo Coolify,
  sem custo a mais.

## Fontes (lidas em 09/12/2026)

- Next.js, deploy e adaptadores: `node_modules/next/dist/docs/app/getting-started/deploying.md` e
  `node_modules/next/dist/docs/app/guides/deploying-to-platforms.md` (a documentação da versão instalada)
- Vercel: <https://vercel.com/pricing>, <https://vercel.com/docs/plans/hobby>,
  <https://vercel.com/docs/limits/fair-use-guidelines> e <https://vercel.com/legal/terms>
- Netlify: <https://www.netlify.com/pricing/>,
  <https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/> e
  <https://www.netlify.com/blog/introducing-netlify-free-plan/>
- Cloudflare Workers: <https://developers.cloudflare.com/workers/platform/pricing/>,
  <https://developers.cloudflare.com/workers/platform/limits/> e
  <https://blog.cloudflare.com/cloudflares-commitment-to-free/>
- OpenNext: <https://opennext.js.org/cloudflare>, <https://opennext.js.org/cloudflare/caching> e
  <https://github.com/opennextjs/opennextjs-cloudflare/releases>
- R2: <https://developers.cloudflare.com/r2/pricing/>
- Cloudflare Images: <https://developers.cloudflare.com/images/pricing/> e
  <https://developers.cloudflare.com/changelog/post/2026-07-01-binding-unique-transformations/>
- Durable Objects: <https://developers.cloudflare.com/durable-objects/platform/pricing/>
- AWS Amplify: <https://aws.amazon.com/amplify/pricing/>
- Firebase: <https://firebase.google.com/pricing>
- Render: <https://render.com/pricing> e <https://render.com/docs/free>
- Hetzner e DigitalOcean: ver o [capítulo 2](02-backends-e-bancos.md)
