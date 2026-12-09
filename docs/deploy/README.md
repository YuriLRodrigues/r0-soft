# Publicar a R0 Soft (e os próximos projetos)

Um guia para aprender deploy com calma: onde hospedar, quanto custa, como ligar o domínio e como o GitHub publica
sozinho. Vale para este site e para os projetos que vierem (API, banco, rotinas). Preços e limites conferidos nas
páginas oficiais em **09/12/2026**. Eles mudam: antes de assinar algo, abra a fonte no fim de cada capítulo.

## Os capítulos

Leia na ordem. Cada um fecha um assunto.

| #   | Capítulo                                             | Responde                                                                   |
| --- | ---------------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | [Onde hospedar o site](01-hospedagem-do-site.md)     | Vercel, Netlify, Cloudflare ou VPS? O que o plano grátis permite para uma empresa? E o teste com este site |
| 2   | [Backends, rotinas, filas e bancos](02-backends-e-bancos.md) | Onde rodar uma API NestJS, cron e fila, e qual Postgres usar, grátis ou barato |
| 3   | [Domínio, DNS, HTTPS e e-mail](03-dominio-dns-e-email.md) | Como registrar o `.com.br`, apontar apex e `www`, ter HTTPS e um `contato@` no domínio |
| 4   | [CI/CD](04-ci-cd.md)                                 | O que o `.github/workflows/ci.yml` faz e como cada PR ganha uma prévia      |
| 5   | [O primeiro deploy deste site](05-primeiro-deploy.md) | O passo a passo, do primeiro commit à conferência no ar                   |

## A recomendação para a R0 Soft

### Hoje: o site

**Cloudflare para tudo, no plano grátis, e o domínio `.com.br` no Registro.br.**

| Peça                    | Onde                                                     | Custo                |
| ----------------------- | -------------------------------------------------------- | -------------------- |
| Código e CI             | GitHub, repositório público, GitHub Actions              | Grátis               |
| Site                    | Cloudflare Workers com o adaptador OpenNext              | Grátis               |
| Cache do ISR            | Cloudflare R2 + Durable Object                           | Grátis               |
| Deploy e prévia por PR  | Cloudflare Workers Builds                                | Grátis (3.000 min/mês) |
| Domínio                 | `r0soft.com.br` (ou o nome livre) no Registro.br, no CPF ou no CNPJ | **R$ 40 por ano** |
| DNS, HTTPS, redirecionamento do `www` | Cloudflare                                 | Grátis               |
| `contato@` no domínio   | Cloudflare Email Routing para o Gmail                    | Grátis               |

**Total: R$ 40 por ano.**

Por quê:

1. **O plano grátis permite uso comercial.** O da Vercel não permite (a R0 Soft pagaria US$ 20 por mês no Pro). O da
   Netlify permite, mas tira o site do ar se os créditos do mês acabarem.
2. **Este site cabe nele: foi testado numa cópia do projeto.** O worker deu 2,0 MiB comprimido (o limite é 3 MiB) e, com o cache no R2, a
   home é servida pronta em toda visita, longe do limite de 10 ms de CPU. Os cabeçalhos de segurança, o sitemap, o
   `robots.txt`, o Open Graph e as imagens em AVIF funcionaram (capítulo 1).
3. **Cresce sem trocar de casa.** Se um limite apertar, o Workers Paid custa US$ 5 por mês, sem mudar o código. A
   mesma conta já tem o DNS, o e-mail, o R2, o D1 e as filas para os próximos projetos.

O custo é uma configuração de uma vez: o adaptador OpenNext e o cache, descritos e testados no
[passo 3 do capítulo 5](05-primeiro-deploy.md#passo-3-pôr-o-adaptador-da-cloudflare-no-projeto).

**Plano B, sem mexer no código:** a Netlify Free. Ela reconhece o Next sozinha e põe o site no ar em minutos; o
domínio e o DNS ficam iguais. Bom para pôr no ar hoje e migrar para a Cloudflare com calma depois
([caminho B do capítulo 5](05-primeiro-deploy.md#caminho-b-netlify-sem-mexer-no-código)).

### Depois: uma API e um banco

| Fase                                | API (NestJS)                          | Banco                           | Custo           |
| ----------------------------------- | ------------------------------------- | ------------------------------- | --------------- |
| Protótipo, demo para cliente        | Railway ou Render grátis (dormem)     | Neon Free                       | Grátis          |
| Primeira API em produção            | Railway Hobby (não dorme)             | Neon Free ou o Postgres do Railway | Uns US$ 5/mês |
| Dois ou mais projetos no ar         | Uma VPS de 4 GB com Coolify           | Postgres na mesma VPS, com backup diário no R2 | Uns € 6/mês, fixo |

A API nasce com um `Dockerfile`, para trocar de fase sem reescrever nada. O site continua na Cloudflare e fala com a
API pelo client gerado do OpenAPI, como o `CLAUDE.md` já prevê. Os detalhes e as alternativas estão no
[capítulo 2](02-backends-e-bancos.md).

## O que já está pronto

- O repositório público <https://github.com/YuriLRodrigues/r0-soft>, com o primeiro commit na `main`.
- [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml): `npm ci`, `npm run check` e `npm run build` em todo
  PR e em todo push na `main`. Começa a rodar no PR que o levar para o GitHub.

## O que depende de você

Este guia não criou nada em conta nenhuma: nem conta na Cloudflare, nem domínio, nem PR. Os passos que criam conta,
gastam dinheiro ou publicam estão marcados com 🔑 no [capítulo 5](05-primeiro-deploy.md). A ordem:

1. 🔑 Um PR com o `ci.yml` e este guia; o CI roda nele. Depois, a proteção da `main`.
2. Adaptador da Cloudflare no projeto, num PR (o Claude pode fazer).
3. 🔑 Conta na Cloudflare, bucket R2 e Workers Builds ligado ao repositório.
4. 🔑 Domínio no Registro.br (R$ 40) e DNS na Cloudflare.
5. `PUBLIC_SITE_URL` com o domínio, e a conferência no ar.

## Palavras que aparecem no guia

| Termo                 | Quer dizer                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------- |
| Deploy                | Publicar uma versão do site                                                                  |
| Build                 | Transformar o código no site pronto para servir (`npm run build`)                            |
| Prévia (preview)      | Um endereço só de um PR, para ver a mudança antes do merge                                   |
| Adaptador             | O que traduz o build do Next para o formato de uma plataforma (OpenNext para a Cloudflare)   |
| ISR                   | A página pronta que o Next refaz de tempos em tempos (aqui, uma vez por dia)                 |
| Worker                | O programa que roda nos servidores da Cloudflare e responde às visitas                       |
| Apex                  | O domínio sem nada na frente: `r0soft.com.br`                                                |
| Nameserver            | O servidor que responde pelo DNS do domínio                                                  |
| Cold start            | A espera do primeiro acesso a um serviço que estava dormindo                                 |
| VPS                   | Um servidor Linux alugado, que você administra                                               |
