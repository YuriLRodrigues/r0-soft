# 5. O primeiro deploy deste site, passo a passo

O caminho é o recomendado no [README](README.md): **GitHub + Cloudflare Workers (OpenNext) + domínio `.com.br`**. No
fim, há o caminho B, pela Netlify, sem mexer no código.

Faça um passo por vez e confira o resultado antes do próximo. Os passos que criam conta, gastam dinheiro ou publicam
algo estão marcados com 🔑: são seus. Se quiser, o Claude prepara os arquivos e os comandos, e você roda.

Os comandos são do PowerShell, na pasta `C:\Pessoal Rz\r0-soft`. No PowerShell, `curl` é outro comando; use
`curl.exe`.

## Passo 1. Conferir o projeto na sua máquina

```powershell
npm run check
```

```powershell
npm run build
```

```powershell
npm run start
```

Com o `start` rodando, em outro terminal:

```powershell
curl.exe -sI http://localhost:3000
```

Têm de aparecer `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`,
`Content-Security-Policy: frame-ancestors 'none'` e `X-Frame-Options: DENY`, e **não** pode aparecer `X-Powered-By`.

## Passo 2. O repositório no GitHub

O repositório deste site já existe: <https://github.com/YuriLRodrigues/r0-soft>, **público**, com o primeiro commit
na `main` (`c4bbabe`, de 09/12/2026). Público é o certo aqui: o site vira portfólio, o GitHub Actions sai de graça e
a proteção da `main` funciona no plano Free (no privado, ela exige o GitHub Pro). O repositório não tem segredo: a
única variável é o endereço público do site, e o `.gitignore` já deixa `.env` e `.env.*` de fora.

Falta pôr o CI para rodar:

1. O `.github/workflows/ci.yml` (e este guia) entram num PR para a `main`. Ao abrir o PR, a aba **Actions** mostra a
   primeira rodada do **CI**, e o resultado aparece no PR. Espere ficar verde antes do merge.
2. Depois que o CI rodou uma vez, proteja a `main` (Settings → Rules → Rulesets), como no
   [capítulo 4](04-ci-cd.md#barrar-o-merge-com-o-ci-vermelho). Daqui em diante, toda mudança entra por PR.

### Para um projeto novo, do zero

Nos próximos projetos, a receita para criar o repositório a partir da pasta local é esta:

1. Veja o que vai entrar no primeiro commit e confira que não aparece nenhum `.env` (só o `.env.example`), nem
   `node_modules`, nem `.next`:

   ```powershell
   git status
   ```

2. 🔑 Faça o primeiro commit (o `pre-commit` roda o lint e o Prettier; o `commit-msg` confere o Conventional
   Commits):

   ```powershell
   git add .
   ```

   ```powershell
   git commit -m "chore: primeira versão do projeto"
   ```

3. 🔑 Crie o repositório e mande o código (o `gh` já está logado na sua conta):

   ```powershell
   gh repo create <nome> --public --source . --remote origin --push
   ```

## Passo 3. Pôr o adaptador da Cloudflare no projeto

Esta é a única mudança de código, e entra num PR (`feat(deploy): adaptador da Cloudflare`). O Claude pode fazer este
passo inteiro; abaixo está o que muda, já testado numa cópia do projeto em 09/12/2026.

1. As dependências, nas versões exatas (o `.npmrc` já salva assim):

   ```powershell
   npm i -D @opennextjs/cloudflare@1.20.20 wrangler@4.172.1
   ```

2. `wrangler.jsonc`, na raiz (a configuração do Worker):

   ```jsonc
   {
     "$schema": "node_modules/wrangler/config-schema.json",
     "name": "r0-soft",
     "main": ".open-next/worker.js",
     "compatibility_date": "2026-12-08",
     "compatibility_flags": ["nodejs_compat", "global_fetch_strictly_public"],
     "assets": { "directory": ".open-next/assets", "binding": "ASSETS" },
     // O próprio Worker, para a revalidação chamar a si mesmo.
     "services": [{ "binding": "WORKER_SELF_REFERENCE", "service": "r0-soft" }],
     // Otimização de imagem do next/image, pelo Cloudflare Images.
     "images": { "binding": "IMAGES" },
     // Cache do ISR: a home pronta fica no R2 e é servida dali, sem renderizar de novo.
     "r2_buckets": [{ "binding": "NEXT_INC_CACHE_R2_BUCKET", "bucket_name": "r0-soft-cache" }],
     // Fila da revalidação (o `revalidate` de um dia), num Durable Object.
     "durable_objects": { "bindings": [{ "name": "NEXT_CACHE_DO_QUEUE", "class_name": "DOQueueHandler" }] },
     "migrations": [{ "tag": "v1", "new_sqlite_classes": ["DOQueueHandler"] }],
     // Variável pública lida em tempo de execução (a revalidação diária refaz a home com ela).
     "vars": { "PUBLIC_SITE_URL": "https://r0soft.com.br" }
   }
   ```

3. `open-next.config.ts`, na raiz:

   ```ts
   import { defineCloudflareConfig } from '@opennextjs/cloudflare'
   import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache'
   import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue'

   export default defineCloudflareConfig({
     incrementalCache: r2IncrementalCache,
     queue: doQueue,
   })
   ```

4. `public/_headers` (cache longo para os arquivos com hash do Next, que a Cloudflare serve sem passar pelo Worker):

   ```
   /_next/static/*
     Cache-Control: public,max-age=31536000,immutable
   ```

5. No `next.config.ts`, no fim, para o `next dev` enxergar os bindings da Cloudflare:

   ```ts
   import('@opennextjs/cloudflare').then((m) => m.initOpenNextCloudflareForDev())
   ```

6. Scripts no `package.json`:

   ```json
   "preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview",
   "deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy",
   "cf-typegen": "wrangler types --env-interface CloudflareEnv cloudflare-env.d.ts"
   ```

7. No `.gitignore`: `.open-next`, `.wrangler` e `.dev.vars*`. No `eslint.config.mjs` (`globalIgnores`) e no
   `.prettierignore`: `.open-next` e `.wrangler`, senão o lint tenta conferir o build gerado.

8. `.nvmrc` com `24`: a Cloudflare (e a Netlify) leem esse arquivo para escolher a versão do Node do build.

Para conferir na sua máquina antes do PR: `npm run preview` sobe o site como na Cloudflare, em
<http://localhost:8787>. O OpenNext avisa que o Windows não é totalmente suportado; o build que vale é o da
Cloudflare, no Linux.

> O comando `npx opennextjs-cloudflare migrate` faz quase tudo isso sozinho, mas tenta logar na Cloudflare pelo
> navegador, reordena os scripts do `package.json` e não configura o cache no R2. Prefira os arquivos acima.

## Passo 4. 🔑 Criar a conta na Cloudflare e o bucket do cache

1. Crie a conta em <https://dash.cloudflare.com> e ligue a verificação em duas etapas.
2. Abra **R2** e ative. O R2 tem 10 GB por mês de graça; a Cloudflare pode pedir um cartão para liberar, mesmo sem
   cobrar nada nesse volume. O cache deste site ocupa poucos KB.
3. Crie o bucket `r0-soft-cache` (o mesmo nome do `wrangler.jsonc`).

O Durable Object da fila não precisa de nada: o Worker cria no primeiro deploy, e o plano Free inclui os Durable
Objects com SQLite.

## Passo 5. 🔑 Ligar o repositório na Cloudflare (Workers Builds)

Siga a tabela do [capítulo 4](04-ci-cd.md#cloudflare-workers-workers-builds). Em resumo:

- Workers & Pages → Create → Import a repository → `r0-soft`;
- Build command `npx opennextjs-cloudflare build`, Deploy command `npx opennextjs-cloudflare deploy`, Non-production
  branch deploy command `npx opennextjs-cloudflare upload`;
- Build variables: `PUBLIC_SITE_URL` = `https://r0soft.com.br`.

O primeiro deploy sai num endereço `https://r0-soft.<sua-conta>.workers.dev`. Abra e navegue: o site já está no ar,
só falta o domínio.

## Passo 6. 🔑 Registrar o domínio e apontar

Siga o [capítulo 3](03-dominio-dns-e-email.md):

1. Registre `r0soft.com.br` (ou o nome livre que escolher) no Registro.br: R$ 40 por ano.
2. Adicione o domínio na Cloudflare (plano Free) e troque os servidores DNS no Registro.br pelos dois da Cloudflare.
3. Quando a zona ficar ativa: no Worker, Domains & Routes → Custom domain → `r0soft.com.br`.
4. Crie o redirecionamento do `www` para o apex.
5. Ligue o DNSSEC e o Always Use HTTPS.

## Passo 7. `PUBLIC_SITE_URL` em produção

O `PUBLIC_SITE_URL` vai no canonical, no sitemap, no `robots.txt`, no Open Graph e nos dados estruturados. Sem ele,
tudo sai com `http://localhost:3000` (foi o que o teste mostrou). Na Cloudflare ele mora em dois lugares, porque é
usado em dois momentos:

| Onde                                       | Por quê                                                                  |
| ------------------------------------------ | ------------------------------------------------------------------------ |
| Workers Builds → **Build variables**       | O build gera a home, o sitemap, o `robots.txt` e a imagem do Open Graph  |
| `vars` do `wrangler.jsonc`                 | A revalidação diária refaz a home dentro do Worker, já no ar             |

O valor é o endereço oficial, **com `https://` e sem barra no fim** (o `env/schema.ts` tira a barra se vier, e para o
build se o valor não for uma URL). Se o domínio final for outro, troque nos dois lugares e refaça o deploy (Deployments
→ Retry, ou um push).

Na Netlify e na Vercel é um lugar só: a variável de ambiente do projeto, no contexto Production.

## Passo 8. Conferir no ar

### Cabeçalhos

```powershell
curl.exe -sI https://r0soft.com.br
```

Confira os seis cabeçalhos do passo 1. Depois os redirecionamentos (os dois devem responder `301` com
`Location: https://r0soft.com.br/`):

```powershell
curl.exe -sI http://r0soft.com.br
```

```powershell
curl.exe -sI https://www.r0soft.com.br
```

Para uma nota e uma explicação de cada cabeçalho, passe o endereço em <https://securityheaders.com>.

### Sitemap e robots

```powershell
curl.exe -s https://r0soft.com.br/robots.txt
```

```powershell
curl.exe -s https://r0soft.com.br/sitemap.xml
```

Os dois têm de mostrar `https://r0soft.com.br`, nunca `localhost`.

### Prévia do link (Open Graph)

1. Veja qual imagem a página anuncia:

   ```powershell
   (curl.exe -s https://r0soft.com.br) -match 'property="og:image" content="([^"]+)"'; $Matches[1]
   ```

   Abra o endereço que aparecer: é a imagem de 1200x630 com o título e os fatos do hero.

2. Teste como cada rede mostra o link:
   - LinkedIn: <https://www.linkedin.com/post-inspector/>
   - Facebook e WhatsApp (o WhatsApp lê as mesmas tags): <https://developers.facebook.com/tools/debug/>
   - Várias de uma vez: <https://www.opengraph.xyz>

   O WhatsApp guarda a prévia por um tempo. Se mudar a imagem, teste com `https://r0soft.com.br/?v=2`.

### Google

1. Em <https://search.google.com/search-console>, adicione a propriedade de **domínio** `r0soft.com.br`. A
   verificação é um registro TXT: crie na Cloudflare.
2. Em Sitemaps, envie `https://r0soft.com.br/sitemap.xml`.
3. Teste os dados estruturados (empresa, fundador, site) em <https://search.google.com/test/rich-results>.

Também dá para pedir ao Claude uma auditoria do site no ar: SEO, links, celular e acessibilidade.

## Se algo der errado

| Sintoma                                             | Causa provável e o que fazer                                              |
| --------------------------------------------------- | ------------------------------------------------------------------------- |
| Build falha na Cloudflare com versão do Node        | Falta o `.nvmrc` com `24` (ou a variável de build `NODE_VERSION=24`)      |
| Sitemap ou canonical com `localhost`                | `PUBLIC_SITE_URL` não estava nas variáveis de build; corrija e refaça o deploy |
| Erro 1102 ou "Worker exceeded CPU" no Free          | A home está sendo renderizada a cada visita: confira o R2 e o `open-next.config.ts`. Se continuar, Workers Paid (US$ 5/mês) |
| Erro 1027                                           | Passou de 100 mil requisições no dia (robô ou pico). Workers Paid, ou uma regra de rate limit na Cloudflare |
| Deploy novo quebrou o site                          | Worker → Deployments → **Rollback** para a versão anterior, e corrija no PR |
| Domínio não abre depois de trocar o DNS             | Espere a propagação (até 24 h) e confira em Registro.br → "Verificação de DNS" |

## Caminho B: Netlify, sem mexer no código

Se quiser o site no ar hoje e deixar a Cloudflare para depois:

1. Passos 1 e 2 (conferir e criar o repositório).
2. 🔑 Crie a conta em <https://app.netlify.com> com o GitHub → Add new project → Import from Git → `r0-soft`. A
   Netlify detecta o Next.
3. Project configuration → Environment variables → `PUBLIC_SITE_URL` = `https://r0soft.com.br` (Production e Deploy
   Previews) → Deploys → Trigger deploy.
4. 🔑 Domínio: registre no Registro.br, ponha o DNS na Cloudflare e crie os CNAME para `<seu-site>.netlify.app` com a
   nuvem cinza ([capítulo 3](03-dominio-dns-e-email.md#netlify)). Na Netlify, adicione `r0soft.com.br` e o `www`.
5. Passo 8 (conferir no ar). Acompanhe os créditos em Team → Usage: o Free tem 300 por mês e o site sai do ar se
   acabarem.

Trocar da Netlify para a Cloudflare depois é só o passo 3 em diante, mais o DNS do domínio.
