# 2. Backends, rotinas, filas e bancos

O site da R0 Soft não tem back-end hoje. Este capítulo é para o dia em que vier uma API em NestJS (a que divulga os
trabalhos, a de um cliente), uma rotina agendada ou uma fila, e o banco por trás delas.

Preços em dólar, lidos nas páginas oficiais em 09/12/2026 (as fontes estão no fim). Plano em dólar vem no cartão com
IOF de compra internacional; plano grátis não cobra nada.

## Antes, quatro ideias

**Sempre ligado ou dorme.** Uma API em NestJS é um processo Node que fica de pé escutando uma porta. Plataforma
"sempre ligada" mantém esse processo rodando e cobra por mês. Plataforma que "escala a zero" (ou "dorme") desliga o
processo quando ninguém acessa, e o primeiro acesso depois espera ele subir de novo (o _cold start_): de 1 segundo a
1 minuto, conforme a plataforma. Dormir é barato e serve para protótipo; para cliente usando de verdade, a primeira
resposta lenta incomoda.

**PaaS ou VPS.** Num PaaS (Railway, Render, Fly.io, Cloud Run) você manda o código pelo Git e a plataforma cuida de
máquina, HTTPS, logs e atualização do sistema. Numa VPS você aluga um servidor Linux e cuida de tudo isso, mas paga um
preço fixo e cabe vários projetos no mesmo servidor. Um painel como o Coolify faz a VPS se comportar quase como um
PaaS.

**Contêiner.** O jeito mais portátil de entregar uma API Nest é um `Dockerfile`. Com ele, a API roda igual em
Railway, Render, Fly.io, Cloud Run e na VPS, e trocar de casa vira trocar de painel.

**Banco perto da API.** Cada ida e volta entre a API e o banco custa a distância entre os dois. API em São Paulo com
banco nos Estados Unidos soma de 100 a 150 ms a cada consulta. Escolha a mesma região para os dois.

## Onde rodar a API

| Opção                                | Grátis                                                                   | Menor pago                                                   | Dorme?                   |
| ------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------ |
| [Railway](https://railway.com)       | US$ 5 de uso por mês, 1 projeto, 3 serviços, até 0,5 GB de RAM          | Hobby: US$ 5/mês, com US$ 5 de uso incluso                   | No grátis, sim; no Hobby, não |
| [Render](https://render.com)         | 512 MB, 0,1 CPU, 750 h/mês                                               | US$ 7/mês (512 MB, menos de 1 CPU)                           | No grátis, após 15 min (acorda em ~1 min) |
| [Fly.io](https://fly.io)             | Pequena cota de uso (as páginas divergem: US$ 5/mês com cartão)          | Máquina de 256 MB: US$ 2,19/mês (US$ 3,54 em São Paulo); 1 GB: US$ 6,70 | Pode dormir, se você configurar |
| [Google Cloud Run](https://cloud.google.com/run) | 2 milhões de requisições/mês e uma cota de CPU e memória       | Por uso, depois da cota                                      | Sim, escala a zero (acorda em segundos) |
| VPS + [Coolify](https://coolify.io)  | O Coolify é grátis; o servidor, não                                     | Hetzner CX23 (2 vCPU, 4 GB): € 5,99/mês; DigitalOcean 1 GB: US$ 6/mês | Não                |

### Quando cada uma compensa

- **Railway Hobby (US$ 5/mês):** a primeira API de cliente em produção, sem cuidar de servidor. O Hobby não dorme e o
  uso cobra US$ 10 por GB de RAM e US$ 20 por vCPU por mês: uma API Nest pequena (300 a 500 MB, CPU quase parada) fica
  perto dos US$ 5 incluídos. Postgres e Redis sobem no mesmo painel, ao lado da API. O plano grátis serve para
  protótipo, porque dorme depois de 5 a 10 minutos sem tráfego.
- **Render grátis:** demo para mostrar a um cliente. Dorme depois de 15 minutos e leva cerca de 1 minuto para
  acordar, e o disco é apagado a cada subida. Para produção, o menor pago é US$ 7/mês.
- **Fly.io:** quando a API precisa estar em São Paulo (região `gru`) e você quer pagar por máquina pequena. É o mais
  "infra": você escreve o `fly.toml` e escolhe máquina, volume e região.
- **Google Cloud Run:** API com pouco tráfego ou com picos, que pode escalar a zero. A cota grátis mensal é generosa
  para um projeto pequeno, mas exige conta de faturamento (cartão) no Google Cloud, e a primeira requisição depois de
  parada espera o contêiner subir. Tem região em São Paulo (`southamerica-east1`).
- **VPS + Coolify:** quando a R0 Soft tiver dois ou mais projetos no ar (seus e de clientes). Um servidor de 4 GB roda
  várias APIs, o Postgres, o Redis e as rotinas por um preço fixo. O Coolify (grátis no modo self-hosted) dá deploy
  por `git push`, HTTPS automático, prévia por PR e backup agendado do banco. O preço: você vira o responsável pelo
  servidor (atualização, firewall, backup, disco cheio).

### Sobre as VPS em 2026

O preço de servidor subiu em 2026 por causa da falta de memória no mercado:

- **Hetzner** (Alemanha, a de melhor custo): reajustou em abril e em junho. Hoje o CX23 (2 vCPU, 4 GB, 40 GB, 20 TB
  de tráfego) sai por € 5,99/mês e o CAX11 (ARM, mesma configuração) por € 6,49/mês, com IPv4. Desde junho há
  falta de estoque: no dia da pesquisa, os dois apareciam como indisponíveis. Os planos baratos ficam na Europa
  (Nuremberg e Helsinque): de 200 a 250 ms do Brasil, o que pesa numa API, mas não num painel interno.
- **DigitalOcean:** 1 GB por US$ 6/mês, com 25 GB e 1 TB de transferência. Não tem região na América do Sul.
- **Vultr:** tem São Paulo. Sites de comparação mostram 1 GB entre US$ 7,50 e US$ 9 por mês lá (não conferi na página
  oficial, que só mostra o preço no painel).
- **Magalu Cloud:** nuvem brasileira, cobra em reais e tem data center no Brasil. A calculadora de preços não abriu
  na pesquisa; vale cotar no painel quando chegar a hora.
- **Oracle Cloud Always Free:** dá VMs ARM de graça para sempre, mas o cadastro recusa muitos cartões, a Oracle
  recupera instância ociosa e há relatos de redução do limite grátis em 2026. Serve para estudar; não ponha cliente
  em cima.

O Coolify pede no mínimo 2 vCPU e 2 GB de RAM, e ele mesmo usa uns 400 MB. Para várias APIs com banco, conte com 4
GB.

## Rotinas agendadas (cron)

- **API sempre ligada (Railway Hobby, VPS):** use o `@nestjs/schedule` dentro da própria API. É o mais simples.
- **API que dorme:** a rotina não roda se o processo está desligado. Use o agendador da plataforma: Cron Job do
  Render (US$ 0,00016 por minuto rodando), cron do Railway, Cloud Scheduler do Google, ou um _Cron Trigger_ de um
  Cloudflare Worker (grátis) que chama um endpoint da API.
- **GitHub Actions com `schedule`:** grátis em repositório público e bom para tarefa de manutenção (refazer o build,
  conferir links). O horário não é exato: pode atrasar alguns minutos.

## Filas e trabalho em segundo plano

| Opção                                         | Grátis                                              | Compensa quando                                                 |
| --------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------- |
| BullMQ + Redis (`@nestjs/bullmq`)             | O Redis roda na sua VPS ou no Railway               | API sempre ligada: é o padrão do Nest                           |
| [Upstash Redis](https://upstash.com)          | 500 mil comandos/mês, 250 MB                        | Cache e rate limit; para BullMQ, cuidado: o BullMQ consulta o Redis o tempo todo e gasta a cota rápido |
| [Upstash QStash](https://upstash.com/qstash)  | 1.000 mensagens/dia                                 | Fila por HTTP: chama a sua API, com nova tentativa; funciona com API que dorme |
| [Cloudflare Queues](https://developers.cloudflare.com/queues/) | 10 mil operações/dia (cada mensagem gasta umas 3) | Quando quem consome a fila é um Worker                    |
| [Inngest](https://www.inngest.com)            | 50 mil execuções/mês (cada passo conta)             | Fluxos com várias etapas, esperas e novas tentativas            |
| [Trigger.dev](https://trigger.dev)            | US$ 5/mês de crédito de execução                    | Tarefas longas (gerar PDF, importar planilha) fora da API       |

## Bancos de dados

| Banco                                            | Grátis                                                                     | Menor pago                              |
| ------------------------------------------------ | -------------------------------------------------------------------------- | --------------------------------------- |
| [Neon](https://neon.com) (Postgres)              | 1 GB por projeto, 100 CU-horas por projeto/mês, 10 branches; dorme após 5 min sem uso e não é pausado | Launch: por uso (US$ 0,106 por CU-hora, US$ 0,35 por GB-mês) |
| [Supabase](https://supabase.com) (Postgres)      | 500 MB, 2 projetos ativos, sem backup; **pausa depois de 1 semana sem uso** | Pro: US$ 25/mês (8 GB, backup diário)  |
| [Prisma Postgres](https://www.prisma.io/postgres) | 200 mil operações/mês, sem backup; ao estourar, para até o mês virar      | Starter: US$ 10/mês                     |
| [PlanetScale](https://planetscale.com) (Postgres) | Não tem                                                                   | PS-5: US$ 5/mês (nó único, 512 MB)      |
| Postgres do Render                               | 1 GB, mas **apagado 30 dias depois de criado**                             | Junto do plano pago do Render           |
| [Aiven](https://aiven.io) (Postgres)             | 1 CPU, 1 GB de RAM, 1 GB de disco, sem escolher região                     | Developer: US$ 5/mês                    |
| [Turso](https://turso.tech) (SQLite)             | 100 bancos, 5 GB, 500 milhões de leituras/mês                              | Developer: US$ 4,99/mês                 |
| [Cloudflare D1](https://developers.cloudflare.com/d1/) (SQLite) | 5 milhões de linhas lidas e 100 mil escritas por dia, 5 GB  | Junto do Workers Paid (US$ 5/mês)      |
| [MongoDB Atlas](https://www.mongodb.com/atlas)   | M0: 512 MB                                                                 | Flex: de US$ 8 a US$ 30/mês             |
| Postgres na sua VPS                              | Sem custo além do servidor                                                 | O backup é por sua conta                |

### Quando cada um compensa

- **Neon:** o Postgres grátis para começar. Não pausa por falta de uso (só dorme e acorda em menos de um segundo) e
  cria um _branch_ do banco por PR, o que combina com a prévia por PR do capítulo de CI/CD. O plano pago cobra por
  uso, sem mensalidade mínima.
- **Supabase:** quando o projeto precisa de login, armazenamento de arquivos e API prontos, além do banco. No grátis,
  o projeto pausa depois de uma semana sem acesso: bom para protótipo, ruim para cliente. Tem região em São Paulo.
- **Prisma Postgres:** se a API usa Prisma e o volume é pequeno. Ao passar das 200 mil operações, o banco para de
  responder até o mês virar.
- **PlanetScale:** Postgres pago e barato (US$ 5) quando o projeto já tem cliente pagando e você quer um banco
  gerenciado com cara de produção.
- **Postgres na VPS (pelo Coolify):** quando a API também está na VPS. Fica ao lado da API e não tem limite de
  operações, mas o backup é seu: agende o `pg_dump` diário no Coolify para um bucket (o R2 da Cloudflare tem 10 GB
  grátis) e teste a restauração uma vez.
- **Turso, D1 e Atlas:** quando o projeto pede SQLite (app com banco por cliente, borda) ou documentos. Para uma API
  Nest com Prisma ou TypeORM, fique no Postgres.
- **Evite em produção:** o Postgres grátis do Render (é apagado em 30 dias) e qualquer banco sem backup.

## A receita para a R0 Soft

1. **Protótipo ou demo:** Railway grátis ou Render grátis para a API, Neon grátis para o banco. Custo zero, aceitando
   que dorme.
2. **Primeira API em produção:** Railway Hobby (US$ 5/mês) com a API, e o banco no Neon grátis (ou o Postgres do
   próprio Railway, pago por uso). Rotinas com `@nestjs/schedule`; fila com BullMQ e o Redis do Railway.
3. **Dois ou mais projetos no ar:** uma VPS de 4 GB com Coolify, com as APIs, o Postgres e o Redis no mesmo
   servidor, e backup diário para o R2. Custo fixo, e cada projeto novo não aumenta a conta até o servidor encher.

Em todos os casos, a API vai num `Dockerfile` desde o começo: é ele que deixa trocar de casa sem reescrever nada.

## Fontes (lidas em 09/12/2026)

- Railway: <https://railway.com/pricing>
- Render: <https://render.com/pricing> e <https://render.com/docs/free>
- Fly.io: <https://fly.io/pricing> e <https://fly.io/docs/about/pricing/>
- Google Cloud Run: <https://cloud.google.com/run/pricing>
- Hetzner: <https://www.hetzner.com/cloud/> e
  <https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/>
- DigitalOcean: <https://www.digitalocean.com/pricing/droplets>
- Vultr (São Paulo, por comparador): <https://valebyte.com/en/vps/brazil/>
- Magalu Cloud: <https://magalu.cloud/precos/>
- Oracle Always Free: <https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm>
- Coolify: <https://coolify.io/pricing> e <https://coolify.io/docs/get-started/installation>
- Neon: <https://neon.com/pricing>
- Supabase: <https://supabase.com/pricing>
- Prisma Postgres: <https://www.prisma.io/pricing>
- PlanetScale: <https://planetscale.com/pricing>
- Aiven: <https://aiven.io/pricing>
- Turso: <https://turso.tech/pricing>
- Cloudflare D1 e Queues: <https://developers.cloudflare.com/d1/platform/pricing/> e
  <https://developers.cloudflare.com/queues/platform/pricing/>
- MongoDB Atlas: <https://www.mongodb.com/pricing>
- Upstash: <https://upstash.com/pricing/redis> e <https://upstash.com/pricing/qstash>
- Inngest: <https://www.inngest.com/pricing>
- Trigger.dev: <https://trigger.dev/pricing>
