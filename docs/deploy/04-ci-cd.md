# 4. CI/CD: conferir todo PR e publicar sozinho

## As duas metades

- **CI (integração contínua):** a cada PR e a cada push na `main`, uma máquina limpa baixa o código, instala as
  dependências e roda o que você roda antes de commitar: `npm run check` e `npm run build`. Se algo quebrar, o PR
  fica vermelho antes de chegar no ar.
- **CD (entrega contínua):** a cada push na `main`, a hospedagem faz o build e publica em produção. A cada PR, ela
  publica uma **prévia** num endereço só daquele PR e comenta o link no PR, para você (ou um cliente) ver a mudança
  antes do merge.

Neste projeto, o CI roda no GitHub Actions (`.github/workflows/ci.yml`) e o CD fica com a hospedagem, ligada direto
ao repositório. Assim nenhum token da hospedagem precisa morar no GitHub.

```
PR aberto ──► GitHub Actions: lint, tipos, testes, build ──► ✔ ou ✘ no PR
          └─► Hospedagem: build + prévia ──► comentário com o link no PR

merge na main ──► GitHub Actions: tudo de novo
              └─► Hospedagem: build + produção
```

## O workflow, linha por linha

O arquivo está em [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml).

| Trecho                                             | O que faz                                                                     |
| -------------------------------------------------- | ----------------------------------------------------------------------------- |
| `on: pull_request` / `push: branches: [main]`      | Roda em todo PR (aberto, atualizado, reaberto) e em todo push na `main`       |
| `workflow_dispatch`                                | Aparece o botão "Run workflow" na aba Actions, para rodar à mão               |
| `permissions: contents: read`                      | O token do workflow só lê o código. Se alguém injetar um passo, ele não escreve no repositório |
| `concurrency` com `cancel-in-progress`             | Dois pushes seguidos no mesmo PR: o primeiro é cancelado e só o último roda. Na `main`, nada é cancelado |
| `runs-on: ubuntu-latest`                           | Máquina Linux do GitHub (hoje o Ubuntu 26.04)                                  |
| `timeout-minutes: 15`                              | Se travar, para em 15 minutos em vez de gastar até 6 horas                     |
| `HUSKY: 0`                                         | O `npm ci` roda o `prepare` (`husky`); no CI não há commit, então os hooks não são instalados |
| `NEXT_TELEMETRY_DISABLED: 1`                       | O Next não manda telemetria do build                                           |
| `actions/checkout@v7`                              | Baixa o código do commit                                                       |
| `actions/setup-node@v7` com `node-version: 24`     | Instala o Node 24 (o `engines` pede `>=24`) e guarda o cache do npm entre as rodadas |
| `npm ci`                                           | Instala exatamente o que está no `package-lock.json`. Falha se o lock estiver fora de sincronia com o `package.json` |
| `npm run check`                                    | ESLint, `next typegen` + `tsc` e Vitest                                         |
| `npm run build`                                    | O build de produção, como a hospedagem fará                                    |

As versões das actions (`checkout` v7.0.1 e `setup-node` v7.2.0) eram as mais novas em 09/12/2026. A tag `@v7`
recebe as correções da major sozinha. Para travar no commit exato (mais seguro contra uma action adulterada),
troque pela SHA da release e deixe o Dependabot atualizar.

**Custo:** em repositório público, o Actions é grátis. Em repositório privado, a conta Free tem US$ 12 por mês de
uso, o que dá 2.000 minutos de Linux. Esta rodada leva uns 3 minutos.

### Ver funcionando

1. Depois do push (ou ao abrir o PR), abra a aba **Actions** do repositório: a rodada "CI" aparece em andamento.
2. Clique nela para ver cada passo e o log. Um passo vermelho mostra o erro, como no seu terminal.
3. Num PR, o resultado aparece no fim da página do PR, em "Checks".

## Barrar o merge com o CI vermelho

Em Settings → **Rules** → Rulesets → New branch ruleset, para a `main`:

- "Require a pull request before merging";
- "Require status checks to pass" → adicione **Lint, tipos, testes e build** (o nome do job; ele só aparece na
  lista depois de rodar uma vez);
- "Block force pushes".

Isso só vale de graça em **repositório público**. Em repositório privado, as regras exigem o GitHub Pro (ou Team).
Mais um motivo para o site da R0 Soft ser público: ele vira portfólio, o Actions sai de graça e a `main` fica
protegida.

Com a regra ligada, só código que passou no CI chega à `main`, e é a `main` que vai para produção.

## Deploy automático com prévia por PR

### Cloudflare Workers (Workers Builds)

A Cloudflare faz o build na máquina dela (Linux) a cada push e comenta a prévia no PR.

1. No painel: Workers & Pages → **Create** → Import a repository → autorize o app da Cloudflare no GitHub só para o
   repositório `r0-soft`.
2. Configuração do build:

   | Campo                                   | Valor                                  |
   | --------------------------------------- | -------------------------------------- |
   | Production branch                       | `main`                                 |
   | Build command                           | `npx opennextjs-cloudflare build`      |
   | Deploy command                          | `npx opennextjs-cloudflare deploy`     |
   | Non-production branch deploy command    | `npx opennextjs-cloudflare upload`     |
   | Build variables                         | `PUBLIC_SITE_URL` = `https://r0soft.com.br` |

3. O nome do Worker no painel precisa ser o mesmo do `name` do `wrangler.jsonc` (`r0-soft`).
4. Em Settings do Worker, deixe **Preview URLs** ligado. Cada PR ganha dois links no comentário: um do commit e um
   fixo da branch, que acompanha os próximos pushes.

O `deploy` publica em produção. O `upload` sobe uma versão nova sem pôr no ar, e é ela que vira a prévia. O plano
Free tem 3.000 minutos de build por mês, com um build por vez.

### Netlify

1. Add new project → Import from Git → escolha o repositório. A Netlify reconhece o Next sozinha (build
   `npm run build`, adaptador próprio).
2. Em Project configuration → Environment variables, crie `PUBLIC_SITE_URL` para o contexto **Production** (e o
   mesmo valor para Deploy Previews, para o canonical das prévias apontar para o site oficial).
3. As **Deploy Previews** vêm ligadas: cada PR ganha um link e um comentário. Prévia não gasta crédito; cada deploy
   de produção gasta 15.

### Vercel

Import Project → escolha o repositório → Environment Variables → `PUBLIC_SITE_URL` em Production. Toda branch ganha
prévia e comentário no PR. Lembre: comercial só no Pro.

### VPS com Coolify

No Coolify: Sources → GitHub App (instalado só no repositório) → New Resource → o repositório, com "Automatic
Deployment" no push da `main` e **Preview Deployments** ligado para PRs (cada PR vira um subdomínio, como
`pr-12.r0soft.com.br`, com um registro DNS curinga `*.r0soft.com.br`).

### E se eu quiser publicar só depois do CI verde?

Com a regra da `main` acima, já é assim na prática: o que chega à `main` passou no CI. Se um dia quiser que o
próprio GitHub Actions publique, acrescente um job `deploy` com `needs: check`, só no push da `main`, que rode
`npx opennextjs-cloudflare build` e `npx opennextjs-cloudflare deploy` com dois segredos do repositório:
`CLOUDFLARE_API_TOKEN` (token com permissão só de editar Workers) e `CLOUDFLARE_ACCOUNT_ID`. Aí o Workers Builds
fica desligado, para não publicar duas vezes.

## Prévia não pode ser indexada

O Google não pode achar a prévia e tratar como cópia do site. Duas proteções:

- **`PUBLIC_SITE_URL` sempre com o domínio oficial**, também nas prévias. O canonical, o sitemap e o Open Graph da
  prévia apontam para `https://r0soft.com.br`, e o Google entende que o oficial é ele.
- Os endereços de prévia (`*.workers.dev`, `deploy-preview-*.netlify.app`, `*.vercel.app`) não são divulgados. A
  Vercel manda `X-Robots-Tag: noindex` nas prévias. Nas outras, se quiser garantir, proteja a prévia com senha (na
  Cloudflare, o Cloudflare Access é grátis até 50 usuários).

## Próximos passos opcionais

- **Dependabot:** um `.github/dependabot.yml` que abre PR toda semana com as atualizações das actions e do npm. O CI
  roda em cada PR dele, e você só faz o merge do que passar.
- **Build agendado:** a página tem `revalidate` de um dia, então os anos de mercado viram sozinhos. Se um dia ela
  deixar de ter, um `schedule` no Actions pode refazer o deploy toda madrugada.

## Fontes (lidas em 09/12/2026)

- `actions/checkout`: <https://github.com/actions/checkout/releases>
- `actions/setup-node`: <https://github.com/actions/setup-node/releases>
- Cobrança do Actions: <https://docs.github.com/en/billing/concepts/product-billing/github-actions>
- Ubuntu 26.04 no `ubuntu-latest`:
  <https://blog.github.com/changelog/2026-09-17-ubuntu-26-generally-available-and-latest-migration/>
- Sintaxe do workflow: <https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions>
- Regras de branch: <https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets>
- Workers Builds: <https://developers.cloudflare.com/workers/ci-cd/builds/> e
  <https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/>
- Prévias de Worker: <https://developers.cloudflare.com/workers/versions-and-deployments/preview-urls/>
- OpenNext, deploy e variáveis: <https://opennext.js.org/cloudflare/howtos/dev-deploy> e
  <https://opennext.js.org/cloudflare/howtos/env-vars>
- Netlify, créditos: <https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/>
