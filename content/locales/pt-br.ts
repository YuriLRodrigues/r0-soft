import type { Dictionary } from './types'

/** Textos do site em português do Brasil, o idioma padrão. Frase com só a primeira letra maiúscula. */
export const ptBR: Dictionary = {
  meta: {
    title: 'R0 Soft · Sites e sistemas sob medida para empresas',
    description:
      'Sites que aparecem no Google, agendamento online, painéis de gestão e sistemas sob medida para empresas. Você fala direto com quem programa.',
    keywords: [
      'criação de sites',
      'sistema sob medida',
      'software sob medida',
      'agendamento online',
      'landing page',
      'painel de gestão',
      'sistema para clínica',
      'empresa de software',
    ],
  },
  common: {
    skipToContent: 'Pular para o conteúdo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    themeToDark: 'Usar tema escuro',
    themeToLight: 'Usar tema claro',
    newTab: '(abre em nova aba)',
  },
  nav: {
    ariaLabel: 'Principal',
    home: 'R0 Soft, voltar ao início',
    labels: {
      solutions: 'Soluções',
      experience: 'Experiência',
      process: 'Como trabalho',
      about: 'Sobre',
      contact: 'Contato',
    },
    cta: 'Começar um projeto',
  },
  hero: {
    eyebrow: 'R0 Soft · Desenvolvimento de software',
    titleLead: 'Software sob medida para empresas,',
    titleAccent: 'da ideia ao sistema no ar.',
    description:
      'Sites que aparecem no Google, painéis que mostram o negócio numa tela só e agendamentos que se confirmam sozinhos. Quem conversa com você é quem cria o sistema.',
    primaryCta: 'Começar um projeto',
    secondaryCta: 'Ver as soluções',
    facts: ['{years} anos de mercado', 'Mais de 10 sistemas no ar', 'Atendimento direto, sem intermediário'],
    orbit: ['Sites', 'Painéis de gestão', 'Agendamento online'],
    intro: 'R0 Soft · software feito do zero',
  },
  systems: {
    label: 'Sistemas que a R0 Soft desenvolve',
    items: {
      site: 'Sites institucionais',
      landing: 'Landing pages',
      scheduling: 'Agendamento online',
      store: 'Loja virtual',
      menu: 'Cardápio digital',
      dashboard: 'Painel de gestão',
      stock: 'Controle de estoque',
      finance: 'Controle financeiro',
      crm: 'Funil de vendas',
      quotes: 'Orçamento online',
      clientPortal: 'Portal do cliente',
      members: 'Área de membros',
      clinic: 'Gestão de clínicas',
      billing: 'Cobrança automática',
      loyalty: 'Programa de fidelidade',
      reports: 'Relatórios automáticos',
    },
  },
  solutions: {
    eyebrow: 'Soluções',
    title: 'O que a R0 Soft entrega',
    description:
      'Do primeiro clique do cliente ao relatório do fim do mês. Cada solução sai pronta para usar, no nome da sua empresa e com documentação para quem vier depois.',
    items: {
      landing: {
        title: 'Landing pages e sites',
        description:
          'Site rápido, que aparece no Google e transforma visita em contato: bonito no celular, com prévia caprichada no WhatsApp e explicando o seu serviço em segundos.',
        tags: ['Aparece no Google', 'Rápido no celular', 'Feito para vender'],
      },
      dashboards: {
        title: 'Dashboards e painéis',
        description:
          'Os números do negócio numa tela só: vendas, atendimentos e metas em gráficos fáceis de ler, com exportação para planilha. Cada pessoa vê só o que o cargo permite.',
        tags: ['Números do dia', 'Acesso por cargo', 'Planilha'],
      },
      scheduling: {
        title: 'Agendamentos',
        description:
          'Agenda online com os horários livres, confirmação e lembrete automáticos, remarcação sem ligação e um painel para quem atende.',
        tags: ['Agenda online', 'Lembrete automático', 'Painel de atendimento'],
      },
      custom: {
        title: 'Sistemas sob medida',
        description:
          'Portal do cliente, área de membros, entrada com a conta do Google, acesso por cargo e histórico de quem fez o quê. O sistema segue o jeito que a sua empresa trabalha.',
        tags: ['Portal do cliente', 'Acesso por cargo', 'Histórico'],
      },
      integrations: {
        title: 'Integrações e automações',
        description:
          'Planilha que vira sistema, dados atualizados todo dia, conexão com os programas que você já usa, e-mail automático e tarefas que rodam sozinhas de madrugada.',
        tags: ['Menos trabalho manual', 'Dados em dia', 'Tarefas automáticas'],
      },
      hosting: {
        title: 'Hospedagem e evolução',
        description:
          'Site no ar com domínio próprio, cópia de segurança, aviso se algo cair e atualização sem tirar do ar. Depois do lançamento, melhorias todo mês em vez de um sistema esquecido.',
        tags: ['Domínio próprio', 'Backup', 'Suporte'],
      },
    },
  },
  experience: {
    eyebrow: 'Experiência',
    title: '{years} anos colocando sistema no ar',
    description:
      'Uma fintech de empréstimos, uma plataforma de poker em Lisboa e programas de incentivo B2B para grandes marcas. É dessa estrada que vêm os padrões de cada projeto da R0 Soft.',
    stats: {
      years: {
        label: 'anos de mercado',
        detail: 'Desde janeiro de 2024, sempre com sistema no ar.',
        spoken: '{value} anos de mercado',
      },
      systems: {
        prefix: '+',
        label: 'sistemas no ar',
        detail: 'Funcionando ao mesmo tempo, da primeira tela à manutenção.',
        spoken: 'Mais de {value} sistemas no ar',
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
        detail: 'Com base própria pronta, padrões escritos e teste em tudo que mexe com dinheiro.',
        spoken: 'Menos de {value} dias para lançar um projeto novo',
      },
    },
    track: {
      label: 'O caminho até aqui',
      stops: [
        { when: '2024', what: 'Fintech de empréstimos' },
        { when: 'Quase 1 ano', what: 'Plataforma de poker em Lisboa' },
        { when: 'Hoje', what: 'Incentivo para grandes marcas' },
      ],
    },
  },
  process: {
    eyebrow: 'Como trabalho',
    title: 'Do primeiro papo ao sistema no ar',
    description:
      'Você fala direto com quem programa, sem intermediário, e vê o projeto funcionando desde a primeira semana.',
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
          'Publicação, domínio, monitoramento e um plano de evolução. O sistema continua vivo depois da entrega.',
        deliverable: 'Sistema no ar',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre',
    title: 'Quem está por trás da R0 Soft',
    role: 'Fundador e desenvolvedor de software',
    paragraphs: [
      'Sou Yuri Leite Rodrigues. Comecei em 2024 numa fintech de empréstimos, passei quase um ano numa plataforma de poker de Lisboa e hoje desenvolvo programas de incentivo para grandes marcas, da primeira tela à publicação.',
      'Criei a R0 Soft para levar esse cuidado a empresas de qualquer tamanho: sistema bem planejado desde a base, teste em tudo que mexe com dinheiro e um projeto que qualquer profissional consegue continuar.',
      'Uso inteligência artificial todo dia para entregar mais rápido, sempre com padrões escritos e revisão minha. As decisões sobre o seu sistema continuam comigo, e com você.',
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
  contactDock: {
    open: 'Abrir os contatos',
    close: 'Fechar os contatos',
    title: 'Fale com a R0 Soft',
    whatsapp: 'WhatsApp',
    whatsappHint: 'Resposta mais rápida',
    whatsappMessage: 'Olá! Vim pelo site da R0 Soft e quero conversar sobre um projeto.',
    email: 'E-mail',
    linkedin: 'LinkedIn',
  },
  footer: {
    brand: {
      eyebrow: 'Por que R0',
      nameLead: 'R de Rodrigues,',
      nameAccent: '0 de do zero.',
      description:
        'Cada sistema começa numa folha em branco, desenhado para o negócio de quem pediu. A base técnica é minha e já vem testada; o produto, as regras e a cara são do seu negócio.',
    },
    tagline: 'Sites e sistemas sob medida para empresas.',
    sectionsTitle: 'Navegação',
    contactTitle: 'Contato',
    elsewhereTitle: 'Em outros lugares',
    rights: '© {year} R0 Soft. Todos os direitos reservados.',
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
