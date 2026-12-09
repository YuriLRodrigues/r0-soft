# 3. Domínio, DNS, HTTPS e e-mail

Este capítulo leva o site de `r0-soft.<conta>.workers.dev` (ou `.netlify.app`, `.vercel.app`) para
`https://r0soft.com.br`. Uso `r0soft.com.br` como exemplo do começo ao fim. Troque pelo nome que você registrar.

## Três coisas diferentes

Domínio, DNS e hospedagem são três serviços, e podem ficar em três empresas:

| Peça                  | O que é                                                            | Onde, no caso da R0 Soft                       |
| --------------------- | ------------------------------------------------------------------ | ---------------------------------------------- |
| **Registro**          | O "cartório": diz que `r0soft.com.br` é seu e quem responde por ele | Registro.br (`.com.br`)                        |
| **DNS**               | A lista telefônica: traduz `r0soft.com.br` no endereço do servidor | Cloudflare (grátis)                            |
| **Hospedagem**        | O servidor que entrega a página                                    | A do capítulo 1                                |

O registro aponta para os **servidores DNS** (os _nameservers_). O DNS guarda os **registros** que apontam para a
hospedagem e para o e-mail.

### Os registros DNS que você vai usar

| Tipo      | Para quê                                                                | Exemplo                                         |
| --------- | ----------------------------------------------------------------------- | ----------------------------------------------- |
| **A**     | Nome para um IPv4                                                       | `r0soft.com.br` → `203.0.113.10`                |
| **AAAA**  | Nome para um IPv6                                                       | `r0soft.com.br` → `2001:db8::10`                |
| **CNAME** | Nome para outro nome (um apelido)                                       | `www` → `r0-soft.netlify.app`                   |
| **MX**    | Quem recebe o e-mail do domínio                                         | `r0soft.com.br` → `route1.mx.cloudflare.net`    |
| **TXT**   | Texto livre: prova de posse, SPF, DKIM, DMARC                           | `v=spf1 include:_spf.mx.cloudflare.net ~all`    |

Dois termos que aparecem em todo painel:

- **Apex (ou raiz):** o domínio sem nada na frente, `r0soft.com.br`. O `www.r0soft.com.br` é um subdomínio. A regra
  do DNS não deixa pôr CNAME no apex, e é aí que as hospedagens complicam. A Cloudflare resolve isso com o _CNAME
  flattening_: você cria um CNAME no apex e ela responde com o IP por baixo.
- **TTL:** quanto tempo os outros servidores guardam a resposta. Na Cloudflare, deixe "Auto". Mudança de DNS leva
  de minutos a algumas horas para valer em todo lugar; mudança de _nameserver_ no Registro.br pode levar até 24 horas.

## Registrar o `.com.br` no Registro.br

O Registro.br (NIC.br) é quem administra o `.br`. Comprar direto lá é o mais barato e evita intermediário.

- **Preço:** R$ 40 por ano. Vários anos de uma vez saem mais baratos: 2 anos R$ 76, 5 anos R$ 184, 10 anos R$ 364.
  O preço é o mesmo desde 2017.
- **CPF ou CNPJ:** pessoa física pode registrar `.com.br`, `.net.br`, `.dev.br`, `.tec.br` e `.app.br` com o CPF.
  Se a R0 Soft for ter CNPJ logo, registre já nele: passar o domínio de CPF para CNPJ depois não se faz pelo painel,
  é um pedido de transferência de titularidade.
- **Pagamento:** Pix, cartão Visa ou Mastercard, ou boleto. Sem pagar, o domínio é congelado e depois liberado
  para outra pessoa registrar. O aviso de renovação chega por e-mail 30 dias antes de vencer.

### Passo a passo

1. Em <https://registro.br>, procure o nome. Teste também variações (`r0soft`, `r0-soft`).
2. Crie a conta com os seus dados de pessoa física (o Registro.br exige o nome real do responsável).
3. **Ative o token** (verificação em duas etapas) em "Segurança": quem toma a conta toma o domínio.
4. Registre o nome e pague. O domínio entra no ar na próxima publicação do Registro.br, que roda a cada 5 minutos.
5. Deixe o DNS no Registro.br por enquanto. A troca para a Cloudflare vem abaixo.

## E um `.com`?

Não é obrigatório. O público da R0 Soft é brasileiro e o `.com.br` passa confiança aqui. Vale registrar o `.com`
para proteger o nome e redirecionar para o `.com.br`:

| Registrador                                                    | `.com` no 1º ano | Renovação          | Observação                                          |
| -------------------------------------------------------------- | ---------------- | ------------------ | --------------------------------------------------- |
| [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) | US$ 10,46 | US$ 10,46          | Preço de custo, sem margem; exige o DNS na Cloudflare |
| [Porkbun](https://porkbun.com/tld/com)                         | US$ 11,81        | Confira na página  | Privacidade do WHOIS grátis                         |

Fuja de registrador com primeiro ano a R$ 1 e renovação cara. Compare sempre o preço da renovação.

## DNS na Cloudflare

Recomendo pôr o DNS na Cloudflare, mesmo que o site fique em outra hospedagem. O plano Free tem DNS rápido, CNAME
flattening no apex, HTTPS, proteção contra DDoS, regras de redirecionamento e o Email Routing (o e-mail do domínio,
abaixo). Se o site for para Cloudflare Workers, é obrigatório: o domínio próprio de um Worker só funciona com a zona
na Cloudflare.

1. Crie a conta em <https://dash.cloudflare.com> (com verificação em duas etapas).
2. "Add a domain" → `r0soft.com.br` → plano **Free**. A Cloudflare lê os registros que já existem.
3. Ela mostra dois _nameservers_, algo como `ana.ns.cloudflare.com` e `bob.ns.cloudflare.com`.
4. No Registro.br, abra o domínio → **Alterar servidores DNS** → troque pelos dois da Cloudflare (sem IP: os campos
   de IP só servem quando o servidor DNS fica dentro do próprio domínio).
5. A Cloudflare avisa por e-mail quando a zona ficar ativa (de minutos a 24 horas).
6. Na Cloudflare, ligue o **DNSSEC** (DNS → Settings) e copie o registro DS que ela mostra para o campo DNSSEC do
   domínio no Registro.br. Ele protege contra resposta de DNS falsificada.

> A página de planos da Cloudflare descreve o Free como "para projetos pessoais ou hobby que não são críticos". É uma
> indicação de perfil, não uma proibição como a da Vercel: o que o Free não tem é suporte por chamado e SLA.

## Apontar o domínio para a hospedagem

Escolha um endereço oficial e redirecione o outro para ele. Para a R0 Soft, o oficial é o apex,
`https://r0soft.com.br`, o mesmo valor do `PUBLIC_SITE_URL`. O `www` redireciona para ele com 301.

### Cloudflare Workers (a recomendação)

1. No Worker `r0-soft`: Settings → **Domains & Routes** → Add → Custom domain → `r0soft.com.br`. A Cloudflare cria o
   registro DNS e o certificado sozinha.
2. Para o `www`: em DNS, crie um registro `AAAA` com nome `www`, valor `100::` e a nuvem laranja (proxy) ligada. Ele
   só existe para a Cloudflare receber o acesso.
3. Em Rules → **Redirect Rules**, use o modelo "Redirect from WWW to root" (301, mantendo o caminho e a query).

### Netlify

1. No site: Domain management → Add a domain → `r0soft.com.br` (e o `www`).
2. Na Cloudflare: `CNAME` do apex (`@`) para `<seu-site>.netlify.app` e `CNAME` do `www` para o mesmo valor, os dois
   com a **nuvem cinza** (só DNS). Proxy da Cloudflare na frente da Netlify atrapalha o certificado e o cache dela.
3. A Netlify emite o certificado (Let's Encrypt) e redireciona um nome para o outro sozinha.

### Vercel

1. No projeto: Settings → Domains → `r0soft.com.br`. Ela oferece criar o `www` com redirecionamento.
2. Copie os valores que o painel mostrar (um `A` para o apex e um `CNAME` para o `www`; os valores mudam por
   projeto). Na Cloudflare, nuvem cinza.

### VPS (Coolify ou outro)

1. Na Cloudflare: `A` do apex para o IPv4 do servidor, `AAAA` para o IPv6, e `CNAME` do `www` para o apex.
2. No Coolify, informe o domínio do app com `https://`: ele pede o certificado ao Let's Encrypt.
3. Se ligar o proxy da Cloudflare (nuvem laranja), ponha SSL/TLS em **Full (strict)**. Nunca em "Flexible": o
   trecho entre a Cloudflare e o servidor ficaria sem criptografia, e com o redirecionamento para HTTPS vira um loop.

## HTTPS

Todas as opções acima emitem e renovam o certificado sozinhas e de graça. O que é seu:

- **O site manda HSTS** (`lib/security-headers.ts`): `max-age` de 2 anos com `includeSubDomains`. O navegador que
  visitar o site passa a recusar HTTP em `r0soft.com.br` **e em todo subdomínio** por 2 anos. Qualquer subdomínio
  futuro (`api.`, `painel.`) precisa nascer com HTTPS. Não acrescente `preload` sem ter certeza, porque sair da lista
  de preload dos navegadores leva meses.
- Na Cloudflare, ligue **Always Use HTTPS** (SSL/TLS → Edge Certificates).

## E-mail no domínio

O site hoje mostra um Gmail (`config/site.ts`). Um `contato@r0soft.com.br` passa mais confiança. Há três caminhos:

| Caminho                                                     | Custo                                  | Receber | Enviar como `contato@`         |
| ----------------------------------------------------------- | -------------------------------------- | ------- | ------------------------------ |
| Cloudflare Email Routing + Gmail                            | Grátis                                 | Sim (encaminha para o Gmail) | Só com um SMTP à parte (abaixo) |
| [Zoho Mail Forever Free](https://www.zoho.com/mail/zohomail-pricing.html) | Grátis, até 5 usuários de 5 GB | Sim | Sim, pela web e pelo app da Zoho (sem IMAP/POP no grátis) |
| [Google Workspace Starter](https://workspace.google.com/intl/pt-BR/pricing) | R$ 40,90 por usuário/mês (sem impostos) | Sim | Sim, no Gmail |

**Para começar: Cloudflare Email Routing.** Em Email → Email Routing, crie `contato@r0soft.com.br` encaminhando para
o seu Gmail. A Cloudflare cria os registros MX e o SPF. Até 200 regras por domínio.

Para **responder** como `contato@` pelo Gmail ("Enviar e-mail como", nas configurações), o Gmail pede um servidor
SMTP. O [Resend](https://resend.com/pricing) dá 3.000 e-mails por mês (100 por dia) de graça e serve de SMTP; você
verifica o domínio lá, que pede os registros DKIM. É o mesmo serviço que um formulário de contato do site usaria
depois.

Quando a R0 Soft tiver mais gente ou precisar de agenda e Drive com o domínio, o Google Workspace resolve tudo de uma
vez.

### SPF, DKIM e DMARC

São três registros TXT que dizem aos outros servidores que um e-mail com o seu domínio é legítimo. Sem eles, o seu
e-mail cai no spam.

- **SPF:** quem pode enviar pelo domínio. **Só um registro SPF por domínio**: com Email Routing e Resend, junte os
  dois num só, por exemplo `v=spf1 include:_spf.mx.cloudflare.net include:<o do Resend> ~all` (o painel de cada um
  mostra o `include`).
- **DKIM:** a assinatura de cada e-mail. Quem envia (Resend, Zoho, Google) dá o registro para você copiar.
- **DMARC:** o que fazer com e-mail que falha nos dois. Comece só observando e aperte depois de algumas semanas:
  `_dmarc` → `v=DMARC1; p=none; rua=mailto:contato@r0soft.com.br`, depois `p=quarantine`.

## Fontes (lidas em 09/12/2026)

- Registro.br, preços e pagamento: <https://registro.br/ajuda/pagamento-de-dominio/>
- Registro.br, categorias por CPF e CNPJ: <https://registro.br/dominio/categorias/>
- Registro.br, troca de servidores DNS: <https://registro.br/ajuda/gerenciamento-de-conta/dns/>
- Cloudflare Registrar: <https://www.cloudflare.com/products/registrar/> (preço do `.com` por
  <https://cfdomainpricing.com/>)
- Porkbun: <https://porkbun.com/tld/com>
- Cloudflare, planos: <https://www.cloudflare.com/plans/>
- Cloudflare Workers, domínio próprio: <https://developers.cloudflare.com/workers/configuration/routing/custom-domains/>
- Cloudflare Email Routing: <https://developers.cloudflare.com/email-routing/>
- Zoho Mail: <https://www.zoho.com/mail/zohomail-pricing.html>
- Google Workspace: <https://workspace.google.com/intl/pt-BR/pricing>
- Resend: <https://resend.com/pricing>
