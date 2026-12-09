import type { Dictionary } from './types'

/** Textos do site em português do Brasil, o idioma padrão. Frase com só a primeira letra maiúscula. */
export const ptBR: Dictionary = {
  meta: {
    title: 'R0 Soft · Software sob medida, do banco de dados ao deploy',
    description:
      'Landing pages, dashboards, sistemas de agendamento e software sob medida para empresas. Projeto direto com quem escreve o código, do banco de dados ao deploy.',
    keywords: [
      'desenvolvimento de software',
      'software sob medida',
      'landing page',
      'dashboard',
      'sistema de agendamento',
      'Next.js',
      'NestJS',
      'desenvolvedor full stack',
    ],
  },
  common: {
    skipToContent: 'Pular para o conteúdo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    themeToDark: 'Usar tema escuro',
    themeToLight: 'Usar tema claro',
    pauseAnimation: 'Pausar animação',
    resumeAnimation: 'Retomar animação',
    newTab: '(abre em nova aba)',
  },
  nav: {
    ariaLabel: 'Principal',
    home: 'R0 Soft, voltar ao início',
    labels: {
      solutions: 'Soluções',
      experience: 'Experiência',
      process: 'Como trabalho',
      projects: 'Projetos',
      about: 'Sobre',
      contact: 'Contato',
    },
    cta: 'Começar um projeto',
  },
  hero: {
    eyebrow: 'R0 Soft · Desenvolvimento de software',
    titleLead: 'Software sob medida para empresas,',
    titleAccent: 'do banco de dados ao deploy.',
    description:
      'Landing pages que aparecem no Google, dashboards que mostram o negócio numa tela só e agendamentos que confirmam sozinhos. Quem conversa com você é quem escreve o código.',
    primaryCta: 'Começar um projeto',
    secondaryCta: 'Ver as soluções',
    facts: ['{years} anos de mercado', 'Mais de 10 sistemas em produção', 'Next.js, NestJS e PostgreSQL'],
    visual: {
      dashboard: {
        title: 'Painel da clínica',
        period: 'Últimos 7 dias',
        chart: 'Agendamentos por dia',
        metrics: [
          { label: 'Agendamentos', value: '128' },
          { label: 'Comparecimento', value: '94%' },
          { label: 'Receita', value: 'R$ 18,4 mil' },
        ],
        days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      },
      agenda: {
        title: 'Agenda de hoje',
        slots: [
          { time: '09:00', name: 'Consulta inicial', status: 'Confirmado' },
          { time: '10:30', name: 'Retorno', status: 'Confirmado' },
          { time: '14:00', name: 'Avaliação', status: 'Lembrete enviado' },
        ],
      },
      landing: {
        title: 'Página no ar',
        url: 'suaempresa.com.br',
        metrics: [
          { label: 'Desempenho', value: '98' },
          { label: 'SEO', value: '100' },
        ],
      },
      toast: 'Novo agendamento: sexta, 15:30',
    },
  },
  stack: {
    label: 'Tecnologias que uso no dia a dia',
    items: [
      'Next.js',
      'React',
      'TypeScript',
      'NestJS',
      'Node.js',
      'PostgreSQL',
      'Drizzle',
      'Redis',
      'Tailwind CSS',
      'GSAP',
      'Turborepo',
      'Docker',
      'Amazon S3',
      'Vitest',
      'Playwright',
      'GitHub Actions',
    ],
  },
  solutions: {
    eyebrow: 'Soluções',
    title: 'O que a R0 Soft entrega',
    description:
      'Do primeiro clique do cliente ao relatório do fim do mês. Cada solução sai pronta para usar, com o código no seu nome e documentação para quem vier depois.',
    items: {
      landing: {
        title: 'Landing pages e sites',
        description:
          'Página rápida, encontrada no Google e feita para converter: SEO técnico, prévia bonita no WhatsApp e animação que explica em vez de enfeitar.',
        tags: ['SEO', 'Desempenho', 'Animação'],
      },
      dashboards: {
        title: 'Dashboards e painéis',
        description:
          'Os números do negócio numa tela só: indicadores, gráficos, filtros que ficam no link e exportação para planilha. Cada pessoa vê o que o cargo permite.',
        tags: ['Indicadores', 'Permissões', 'Exportação'],
      },
      scheduling: {
        title: 'Agendamentos',
        description:
          'Agenda online com os horários livres, confirmação e lembrete automáticos, remarcação sem ligação e um painel para quem atende.',
        tags: ['Agenda online', 'Lembretes', 'Painel'],
      },
      custom: {
        title: 'Sistemas sob medida',
        description:
          'Portal do cliente, área de membros, login único com Google ou OpenID Connect, permissões por cargo e registro de quem fez o quê.',
        tags: ['Login único', 'Portais', 'Auditoria'],
      },
      integrations: {
        title: 'Integrações e automações',
        description:
          'Planilha que vira banco de dados, carga diária de dados, APIs de terceiros, e-mail automático e rotinas que rodam sozinhas de madrugada.',
        tags: ['APIs', 'Cargas de dados', 'Rotinas'],
      },
      hosting: {
        title: 'Hospedagem e evolução',
        description:
          'Deploy automático, domínio, monitoramento e backup. Depois do lançamento, melhorias todo mês em vez de um sistema esquecido.',
        tags: ['Deploy automático', 'Domínio', 'Suporte'],
      },
    },
  },
  experience: {
    eyebrow: 'Experiência',
    title: '{years} anos colocando sistema em produção',
    description:
      'Uma fintech de empréstimos, uma plataforma de poker em Lisboa e programas de incentivo B2B para grandes marcas. É dessa estrada que vêm os padrões de cada projeto da R0 Soft.',
    stats: {
      years: {
        label: 'anos de mercado',
        detail: 'Desde janeiro de 2024, sempre com sistema em produção.',
        spoken: '{value} anos de mercado',
      },
      systems: {
        prefix: '+',
        label: 'sistemas em produção',
        detail: 'Ao mesmo tempo, do modelo de dados ao deploy.',
        spoken: 'Mais de {value} sistemas em produção',
      },
      users: {
        suffix: ' mil',
        label: 'usuários num só portal',
        detail: 'Com ranking recalculado a cada 30 minutos, sem tela vazia.',
        spoken: '{value} mil usuários num só portal',
      },
      launch: {
        prefix: '<',
        label: 'dias para lançar um projeto novo',
        detail: 'Com template próprio, padrões escritos e testes nas regras que mexem com dinheiro.',
        spoken: 'Menos de {value} dias para lançar um projeto novo',
      },
    },
  },
  process: {
    eyebrow: 'Como trabalho',
    title: 'Do primeiro papo ao sistema no ar',
    description:
      'Você fala direto com quem escreve o código, sem intermediário, e vê o projeto funcionando desde a primeira semana.',
    steps: [
      {
        title: 'Conversa',
        description:
          'Entendo o negócio, quem vai usar e o que precisa sair do papel primeiro. Daqui sai um escopo curto e uma proposta clara.',
        deliverable: 'Escopo e proposta',
      },
      {
        title: 'Protótipo',
        description: 'Antes do código, você vê as telas principais e aprova o caminho. Mudar nessa fase custa pouco.',
        deliverable: 'Telas aprovadas',
      },
      {
        title: 'Desenvolvimento',
        description:
          'Entregas semanais num link de teste, para você acompanhar e ajustar no meio do caminho, não só no fim.',
        deliverable: 'Versões semanais',
      },
      {
        title: 'Lançamento e cuidado',
        description:
          'Deploy, domínio, monitoramento e um plano de evolução. O sistema continua vivo depois da entrega.',
        deliverable: 'Sistema no ar',
      },
    ],
  },
  projects: {
    eyebrow: 'Projetos',
    title: 'Código aberto no GitHub',
    description:
      'Projetos meus que qualquer pessoa pode abrir, rodar e ler. Os sistemas de clientes ficam fora daqui, mas seguem os mesmos padrões.',
    cta: 'Ver o portfólio completo',
    repoCta: 'Ver no GitHub',
    items: {
      turboRepoTemplate: {
        name: 'Turbo Repo Template',
        tagline: 'Monorepo pronto para um produto novo',
        description:
          'API em NestJS com Drizzle, web em Next.js 16, landing em três idiomas e um design system próprio. Contas, sessões e preferências já vêm prontas e testadas.',
        imageAlt: 'Capa do Turbo Repo Template com a estrutura do monorepo',
      },
      fullstackTemplates: {
        name: 'Fullstack Templates',
        tagline: 'API e front que já nascem com padrão',
        description:
          'API em NestJS com Clean Architecture e um front em Next.js que consome a API por um client gerado do OpenAPI, com cadastro, login e um CRUD rodando de verdade.',
        imageAlt: 'Capa do template de API em NestJS com Drizzle',
      },
      nitroHub: {
        name: 'NITRO HUB',
        tagline: 'As ferramentas do PC gamer num app só',
        description:
          'App grátis para Windows que junta medidor de FPS, sensores com alertas e otimizações com botão de desfazer, com landing page em Next.js.',
        imageAlt: 'Tela do NITRO HUB com o medidor de FPS e os sensores',
      },
      workoutTracker: {
        name: 'Workout Tracker',
        tagline: 'Treino, carga e progresso no mesmo lugar',
        description:
          'App de academia com API em NestJS e web em Next.js: o usuário monta treinos, registra série por série e acompanha a evolução em gráficos.',
        imageAlt: 'Tela do Workout Tracker com os treinos da semana',
      },
    },
  },
  about: {
    eyebrow: 'Sobre',
    title: 'Quem está por trás da R0 Soft',
    role: 'Fundador e desenvolvedor full stack',
    paragraphs: [
      'Sou Yuri Leite Rodrigues. Comecei em 2024 no frontend de uma fintech de empréstimos, passei quase um ano numa plataforma de poker de Lisboa e hoje desenvolvo programas de incentivo B2B para grandes marcas, do modelo de dados ao deploy.',
      'Criei a R0 Soft para levar esse cuidado a empresas de qualquer tamanho: modelo de dados bem pensado, teste nas regras que mexem com dinheiro e código que outra pessoa consegue manter.',
      'Uso IA todo dia no desenvolvimento, com padrões escritos que fazem os agentes seguirem o projeto. A decisão de produto e a revisão continuam comigo.',
    ],
    photoAlt: 'Yuri Leite Rodrigues, fundador da R0 Soft, de camisa preta e braços cruzados',
    linksTitle: 'Saiba mais sobre mim',
    links: {
      portfolio: 'Portfólio',
      resume: 'Currículo em PDF',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Tem um projeto em mente?',
    description:
      'Conte o que você precisa, para quem é e para quando. Eu respondo com as perguntas certas e, se fizer sentido, com uma proposta.',
    emailCta: 'Enviar um e-mail',
    emailSubject: 'Projeto com a R0 Soft',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado',
    linkedinCta: 'Chamar no LinkedIn',
  },
  footer: {
    tagline: 'Software sob medida, do banco de dados ao deploy.',
    sectionsTitle: 'Navegação',
    elsewhereTitle: 'Em outros lugares',
    rights: '© {year} R0 Soft. Todos os direitos reservados.',
    madeBy: 'Feito em Next.js por Yuri Leite Rodrigues.',
    backToTop: 'Voltar ao topo',
  },
  notFound: {
    eyebrow: 'Erro 404',
    title: 'Esta página não existe.',
    description:
      'O endereço pode ter mudado ou ter sido digitado com algum erro. Volte ao início para ver tudo o que a R0 Soft faz.',
    cta: 'Voltar ao início',
  },
  error: {
    eyebrow: 'Algo deu errado',
    title: 'Esta página não abriu.',
    description:
      'Pode ter sido uma falha de conexão. Tente de novo; se continuar, me mande por e-mail o código que aparece abaixo.',
    retry: 'Tentar de novo',
    home: 'Voltar ao início',
    code: 'Código',
  },
}
