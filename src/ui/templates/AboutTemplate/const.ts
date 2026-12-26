const WORK_CONTENT = [
  {
    startedAt: new Date("2026-02-01T12:00:00"),
    companyName: "teceo",
    position: "Engenheiro Full Stack Sênior · Tech Lead de DevEx e IA",
    highlights: [
      "Lidero o time que cuida da base da plataforma: autenticação e sessão, permissões, notificações, mensagens e o design system compartilhado.",
      "Puxo a adoção de IA na engenharia: agentes e skills internos pra gerar, revisar e documentar código, com rollout controlado e foco em assertividade.",
      "Lidero a migração do design system pra uma versão nova, com frameworks de tela de objeto e de listagem sobre MUI v7 usados pela plataforma toda.",
      "Defino processos, ferramentas e documentação voltados pra developer experience.",
    ],
  },
  {
    startedAt: new Date("2023-09-01T12:00:00"),
    exitedAt: new Date("2026-01-01T12:00:00"),
    companyName: "teceo",
    position: "Engenheiro Full Stack",
    highlights: [
      "Liderei a refatoração do chat, criando um serviço dedicado pra mensagens em tempo real.",
      "Implementei o modo offline da aplicação web.",
      "Fiz o upgrade de libs core da plataforma: React (com React Compiler) e Material UI.",
      "Fortaleci a cultura de code review, trouxe review automatizado com IA e refatorei o sistema de formulários e os filtros dinâmicos.",
    ],
  },
  {
    startedAt: new Date("2022-06-01T12:00:00"),
    exitedAt: new Date("2023-06-01T12:00:00"),
    companyName: "Juntos Somos Mais",
    position: "Engenheiro Full Stack",
    highlights: [
      "Co-liderei a arquitetura de um produto novo e a migração de uma API monolítica para serviços modulares.",
      "Desenvolvi serviços em NestJS com filas SQS e funções Lambda na AWS.",
      "Criei um logger que rastreava o ciclo de vida inteiro de uma requisição, facilitando debug na API distribuída.",
    ],
  },
  {
    startedAt: new Date("2021-08-01T12:00:00"),
    exitedAt: new Date("2022-06-01T12:00:00"),
    companyName: "Doctor Web",
    position: "Desenvolvedor React",
    highlights: [
      "Introduzi a cultura de code review e boas práticas adotadas na maioria dos projetos.",
      "Entreguei projetos em React, TypeScript e React Native, e liderei um site novo em Next.js.",
    ],
  },
  {
    startedAt: new Date("2020-11-01T12:00:00"),
    exitedAt: new Date("2021-08-01T12:00:00"),
    companyName: "Lean Company Digital",
    position: "Desenvolvedor Full Stack Júnior",
    highlights: [
      "Tocava frontend e backend em vários projetos ao lado de dois engenheiros sêniores.",
      "Aprendi e coloquei em produção Python (Flask), Dart (Flutter), FeathersJS e React.",
    ],
  },
  {
    startedAt: new Date("2022-10-01T12:00:00"),
    exitedAt: new Date("2023-06-01T12:00:00"),
    companyName: "Freelances",
    position: "Tech Lead e Desenvolvedor Front-end",
    highlights: [
      "Tech lead de um time de desenvolvedores juniores: sprints, escolha de tecnologia e entrega.",
      "Auditorias de codebase com relatório de melhorias pra clientes.",
    ],
  },
];

const STACK_CONTENT = [
  { area: "Linguagens", items: ["TypeScript", "JavaScript", "Python", "Dart"] },
  {
    area: "Frontend",
    items: ["React", "Next.js", "React Native", "Material UI", "Angular"],
  },
  {
    area: "Backend",
    items: ["Node.js", "NestJS", "REST", "FeathersJS", "Flask"],
  },
  {
    area: "Dados e infra",
    items: [
      "PostgreSQL",
      "Redis",
      "Prisma",
      "Docker",
      "Kubernetes",
      "AWS SQS e Lambda",
    ],
  },
  {
    area: "Testes e observabilidade",
    items: ["Playwright", "k6", "Elastic APM", "OpenTelemetry"],
  },
  {
    area: "IA e DevEx",
    items: [
      "Claude Code",
      "agentes e skills",
      "MCP servers",
      "CodeRabbit",
      "React Compiler",
    ],
  },
];

const EXPERIENCES_CONTENT = [
  {
    projectName: "Triider",
    technologiesUsed: [
      "TypeScript",
      "NestJS",
      "React",
      "React Native",
      "Next.js",
      "Angular",
    ],
    overview:
      "Mantive todos os fronts, com fluxo de refresh de token em todas as aplicações, e participei da API monolítica e dos serviços novos com SQS e Lambda.",
  },
  {
    projectName: "Timenote",
    technologiesUsed: ["TypeScript", "FeathersJS", "React", "Flutter"],
    overview:
      "Comecei a API em FeathersJS, o painel administrativo em React e o aplicativo em Flutter, aprendendo Dart pra isso.",
  },
  {
    projectName: "DataLeader",
    technologiesUsed: ["Python", "Flask", "React", "Material UI"],
    overview:
      "Aprendi Python pra trabalhar na API em Flask e mantive o frontend em React, com calendários e agendamentos.",
  },
  {
    projectName: "Bassi.Marfrig e Farmazon",
    technologiesUsed: ["TypeScript", "React", "React Native"],
    overview:
      "Funcionalidades, manutenção e refatoração dos fronts, aplicando boas práticas e padrões.",
  },
  {
    projectName: "SOL Copérnico",
    technologiesUsed: ["TypeScript", "Next.js"],
    overview: "Site novo em Next.js pra um cliente.",
  },
  {
    projectName: "POCs",
    technologiesUsed: ["React", "React Native"],
    overview:
      "Revisão de código de uma POC pra deixar o time pronto pra escalar, organização do backlog e conclusão de parte de um app.",
  },
];

const LANGUAGES = [
  "Português (nativo)",
  "Inglês (técnico)",
  "Espanhol (intermediário)",
];

export { EXPERIENCES_CONTENT, LANGUAGES, STACK_CONTENT, WORK_CONTENT };
