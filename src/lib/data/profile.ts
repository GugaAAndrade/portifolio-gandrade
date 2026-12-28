// Conteúdo editorial da home. Tudo o que aparece nas seções vem daqui.

export const profile = {
  name: "Gustavo Andrade",
  firstName: "Gustavo",
  lastName: "Andrade",
  role: "Desenvolvedor Full Stack",
  city: "Aracaju, SE",
  email: "dev.gustavo.contato@gmail.com",
  whatsapp: "https://wa.me/5579999191125",
  github: "https://github.com/GugaAAndrade",
  githubUser: "GugaAAndrade",
  linkedin: "https://www.linkedin.com/in/guga-andrade/",
  instagram: "https://instagram.com/guga_andrade__",
};

export const heroChips = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "Supabase",
];

export const marqueeItems = [
  "Desenvolvedor Full Stack",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Python",
  "Automação & RPA",
  "Java",
  "Supabase",
  "Firebase",
  "APIs REST",
];

export type FeaturedWork = {
  slug: string;
  title: string;
  category: string;
  status: string;
  question: string;
  summary: string;
  stack: string[];
  // Wide tiles show the desktop screen; the others, the phone.
  screen?: string;
  phone?: string;
  url?: string;
  domain?: string;
};

export const featuredWorks: FeaturedWork[] = [
  {
    slug: "footly",
    title: "Footly",
    category: "Jogos de futebol",
    status: "Beta no ar",
    question: "Como fazer um palpite valer o mesmo para toda a torcida?",
    summary:
      "Minigames com desafio diário, modo infinito e ranking. O servidor confere cada palpite, então a resposta nunca vai junto com a página.",
    stack: ["React", "Supabase", "PostgreSQL"],
    screen: "/work/screens/footly-palpites.webp",
    url: "https://footly.com.br",
    domain: "footly.com.br",
  },
  {
    slug: "neccup-system",
    title: "NECCUP",
    category: "Campeonato de Fut7",
    status: "Novo visual, em prévia",
    question: "O que acontece com o cartão da última rodada?",
    summary:
      "Placar, tabela, atletas e suspensões seguem o regulamento de cada competição.",
    stack: ["Next.js", "Firebase"],
    phone: "/work/mobile/neccup-novo.jpg",
    url: "https://www.neccup.com.br",
    domain: "neccup.com.br",
  },
  {
    slug: "fast-photo",
    title: "FastPhoto",
    category: "Totem de fotos",
    status: "Projeto para cliente",
    question: "Como uma confirmação de pagamento chega à impressora?",
    summary:
      "Formato, pagamento na maquininha e impressão viram um único pedido.",
    stack: ["Next.js", "Node.js", "Socket.IO"],
    phone: "/work/mobile/fastphoto.jpg",
    url: "https://painel.fastphoto.com.br/",
    domain: "painel.fastphoto.com.br",
  },
  {
    slug: "estoqueria",
    title: "Estoqueria",
    category: "Controle de estoque",
    status: "Produto próprio",
    question: "Qual peça vai faltar antes de a entrega chegar?",
    summary:
      "Cada cor e tamanho tem saldo e ritmo de venda próprios. O sistema cruza isso com o prazo do fornecedor e avisa o que pedir.",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    screen: "/work/screens/estoqueria-variacoes.webp",
  },
];

export type LiveProject = {
  slug: string;
  title: string;
  description: string;
  domain: string;
  url: string;
  screen: string;
  // The first project may bring a second phone.
  mobile: string[];
  note?: string;
};

// Lista padrão, usada até o admin salvar outra em "Projetos no ar".
// Também guarda os textos e as telas destes projetos.
export const liveProjects: LiveProject[] = [
  {
    slug: "neccup-system",
    title: "NECCUP",
    description:
      "Placar, súmula, tabela e a história de cada edição, com um visual inspirado no cordel.",
    domain: "neccup.com.br",
    url: "https://www.neccup.com.br",
    screen: "/work/screens/neccup-novo.webp",
    mobile: ["/work/mobile/neccup-novo.jpg", "/work/mobile/neccup-temporada.jpg"],
    note: "Prévia do novo visual. O endereço ainda abre a versão atual.",
  },
  {
    slug: "footly",
    title: "Footly",
    description:
      "Desafios diários, palpites e rankings para disputar com a torcida.",
    domain: "footly.com.br",
    url: "https://footly.com.br",
    screen: "/work/screens/footly.webp",
    mobile: ["/work/mobile/footly.jpg"],
  },
  {
    slug: "rafaela-arquiteta",
    title: "Rafaela Andrade",
    description:
      "Projetos de interiores com galeria, ficha e conceito em páginas próprias.",
    domain: "arqrafaelaandrade.com",
    url: "https://www.arqrafaelaandrade.com/",
    screen: "/work/screens/rafaela.webp",
    mobile: ["/work/mobile/rafaela.jpg"],
  },
  {
    slug: "fast-photo",
    title: "FastPhoto",
    description:
      "Escolha do formato, pagamento na maquininha e impressão no local.",
    domain: "painel.fastphoto.com.br",
    url: "https://painel.fastphoto.com.br/",
    screen: "/work/screens/fastphoto.webp",
    mobile: ["/work/mobile/fastphoto.jpg"],
  },
];

export const publicRepos = [
  {
    name: "sporthub-front",
    title: "SportHub — front-end",
    description:
      "Interfaces de login, perfil e estabelecimentos para o site de aluguel de quadras esportivas.",
    stack: ["TypeScript", "Next.js", "React"],
  },
  {
    name: "daily-diet-api",
    title: "Daily Diet API",
    description:
      "API REST em Python para registrar refeições e acompanhar a dieta. Desafio da Rocketseat.",
    stack: ["Python", "API REST"],
  },
  {
    name: "portifolio-gandrade",
    title: "Este portfólio",
    description:
      "Next.js com páginas de estudo de caso, formulário de contato e painel administrativo de projetos e leads.",
    stack: ["TypeScript", "Next.js", "Firebase"],
  },
];

export type TimelineKind = "trabalho" | "freelance" | "mentoria";

export type TimelineItem = {
  slug: string;
  title: string;
  org: string;
  kind: TimelineKind;
  start: [number, number]; // ano e mês (1-12)
  end?: [number, number];
  current?: boolean;
  /** Mostra só o ano de início, quando o mês não é conhecido. */
  yearOnly?: boolean;
  where: string;
  bullets: string[];
  link?: string;
};

export const timeline: TimelineItem[] = [
  {
    slug: "freelance-ia",
    title: "Desenvolvimento de Soluções e Integrações com IA",
    org: "Freelancer",
    kind: "freelance",
    start: [2026, 1],
    current: true,
    yearOnly: true,
    where: "Projetos sob demanda para clientes",
    bullets: [
      "Desenvolvo soluções sob medida com inteligência artificial e integro ferramentas de IA em sites, sistemas e processos de trabalho.",
      "Crio automações que reduzem tarefas manuais e aumentam a produtividade dos clientes.",
      "Conduzo o projeto inteiro: levantamento das necessidades, planejamento, execução e suporte depois da entrega.",
    ],
  },
  {
    slug: "casse",
    title: "Analista de Desenvolvimento e Sistemas",
    org: "CASSE",
    kind: "trabalho",
    start: [2025, 2],
    end: [2025, 9],
    where: "Caixa de Assistência dos Empregados do Banese · Aracaju, presencial",
    bullets: [
      "Desenvolvi e mantive APIs REST em Java com Spring Boot e em C#, com endpoints, validações e integrações entre sistemas corporativos.",
      "Construí automações em Python para otimizar processos internos e usei SQL em consultas, análises e validações de dados.",
      "Participei do levantamento de requisitos com as áreas de negócio e acompanhei as demandas com metodologias ágeis.",
      "Dei suporte à infraestrutura de TI: chamados, acessos, equipamentos, monitoramento de sistemas e documentação técnica.",
    ],
  },
  {
    slug: "banese-pleno",
    title: "Programador de Sistemas Pleno",
    org: "Banese",
    kind: "trabalho",
    start: [2024, 3],
    end: [2025, 2],
    where: "Banco do Estado de Sergipe · Aracaju, presencial",
    bullets: [
      "Desenvolvi automações de alta complexidade, definindo arquitetura, estrutura e padrões das soluções.",
      "Criei integrações com APIs, sistemas corporativos, bancos de dados e ferramentas de inteligência artificial.",
      "Implantei, monitorei e sustentei robôs em produção, resolvendo incidentes críticos.",
      "Revisei código e dei apoio técnico a trainees e juniores, além de apresentar soluções e resultados às áreas de negócio.",
    ],
  },
  {
    slug: "banese-junior",
    title: "Programador de Sistemas Júnior",
    org: "Banese",
    kind: "trabalho",
    start: [2023, 9],
    end: [2024, 3],
    where: "Banco do Estado de Sergipe · Aracaju, presencial",
    bullets: [
      "Desenvolvi automações de média complexidade a partir do mapeamento de processos do banco.",
      "Integrei robôs com sistemas, planilhas, bancos de dados, e-mails e aplicações web.",
      "Fiz testes unitários e integrados, acompanhei a homologação e mantive robôs em produção.",
    ],
  },
  {
    slug: "banese-trainee",
    title: "Programador de Sistemas Trainee",
    org: "Banese · BaneseLabs",
    kind: "trabalho",
    start: [2023, 2],
    end: [2023, 9],
    where: "BaneseLabs, programa de formação em desenvolvimento do Banese",
    bullets: [
      "Fui selecionado para o BaneseLabs e comecei apoiando o desenvolvimento de automações para tarefas repetitivas.",
      "Mapeei processos com as áreas envolvidas, documentei soluções e testei os robôs.",
      "Monitorei robôs em produção e ajudei na correção de incidentes.",
    ],
  },
  {
    slug: "unit-mentor",
    title: "Mentor dos cursos de TI",
    org: "Universidade Tiradentes",
    kind: "mentoria",
    start: [2023, 1],
    end: [2024, 2],
    where: "Unit · Aracaju",
    bullets: [
      "Orientei estudantes de TI em programação, bancos de dados e práticas de desenvolvimento.",
      "Apoiei projetos acadêmicos incentivando resolução de problemas e trabalho em equipe.",
      "Levei a experiência de mercado para aproximar a teoria das aplicações reais.",
    ],
  },
];

export const languages = [
  { name: "Português", level: "nativo" },
  { name: "Inglês", level: "intermediário" },
];

export const education = {
  course: "Bacharelado em Ciência da Computação",
  school: "Universidade Tiradentes (Unit)",
  period: "jan/2021 — jul/2025",
};

export const certifications = [
  {
    title: "Essentials Automation 2024",
    issuer: "Automation Anywhere",
    date: "mai 2025",
    highlight: true,
  },
  { title: "Next.js", issuer: "Rocketseat", date: "mar 2026" },
  { title: "Arquitetura de Software e Padrão MVC", issuer: "Rocketseat", date: "dez 2025" },
  { title: "Design de código", issuer: "Rocketseat", date: "dez 2025" },
  { title: "Fundamentos da Cultura DevOps", issuer: "Rocketseat", date: "2025" },
  { title: "Fundamentos de C#", issuer: "Rocketseat", date: "2025" },
  { title: "Fundamentos do Spring Boot", issuer: "Rocketseat", date: "fev 2025" },
  { title: "Fundamentos de Java", issuer: "Rocketseat", date: "fev 2025" },
  { title: "Curso de Python 3 Avançado", issuer: "Udemy", date: "fev 2024" },
];

export type StackItem = { name: string; where: string; tag?: string };
export type StackGroup = {
  id: string;
  title: string;
  icon: "layout" | "database" | "workflow" | "wrench";
  items: StackItem[];
};

export const stackGroups: StackGroup[] = [
  {
    id: "front",
    title: "Front-end",
    icon: "layout",
    items: [
      {
        name: "Next.js",
        where: "NECCUP, Estoqueria, FastPhoto, Claraboia e este portfólio.",
        tag: "principal",
      },
      { name: "React", where: "Arena de jogos do Footly e telas do SportHub." },
      { name: "TypeScript", where: "Em todos os projetos recentes, do front ao back." },
      { name: "Tailwind CSS", where: "Claraboia Arquitetura e SportHub." },
      { name: "Three.js", where: "Visualizações do Exoplorer." },
      { name: "Framer Motion", where: "Animações de interface deste site." },
    ],
  },
  {
    id: "back",
    title: "Back-end & dados",
    icon: "database",
    items: [
      {
        name: "Python",
        where: "Automações e robôs no Banese e na CASSE; API de coleta do Footly.",
        tag: "principal",
      },
      { name: "Java", where: "APIs de integração entre sistemas na CASSE." },
      { name: "C#", where: "APIs de negócio na CASSE." },
      {
        name: "PostgreSQL",
        where: "Regras e ranking do Footly, estoque da Estoqueria, pedidos do FastPhoto.",
      },
      { name: "SQL", where: "Análise, validação e otimização de dados na CASSE." },
      { name: "Supabase", where: "Login com Google e progresso do Footly." },
      { name: "Firebase", where: "Firestore e Auth da NECCUP e painel deste site." },
      { name: "Node.js", where: "Agente local de impressão do FastPhoto." },
      { name: "Prisma", where: "Modelagem multiempresa da Estoqueria." },
    ],
  },
  {
    id: "auto",
    title: "Automação & integrações",
    icon: "workflow",
    items: [
      {
        name: "RPA",
        where: "Dois anos automatizando processos no Banese. Certificado Automation Anywhere.",
        tag: "principal",
      },
      { name: "Web scraping", where: "Coleta e normalização dos 2.300+ jogadores do Footly." },
      { name: "Mercado Pago", where: "Pix e maquininha Point no totem do FastPhoto." },
      { name: "Socket.IO", where: "Servidor conversando com a cabine de impressão." },
      { name: "APIs REST", where: "Integrações entre sistemas, serviços e hardware." },
      {
        name: "Integrações com IA",
        where: "IA em sites, sistemas e robôs: no Banese e nos projetos como freelancer.",
        tag: "principal",
      },
    ],
  },
  {
    id: "tools",
    title: "Infra & ferramentas",
    icon: "wrench",
    items: [
      { name: "Git & GitHub", where: "Versionamento e revisão de todos os projetos." },
      { name: "Vercel", where: "Deploy contínuo do Footly integrado ao GitHub." },
      { name: "Docker", where: "Parte da stack de infraestrutura do dia a dia." },
      { name: "Zod", where: "Validação de formulários e APIs deste site." },
      { name: "Flask", where: "APIs de estudo, como a Daily Diet API.", tag: "estudo" },
      { name: "Spring Boot", where: "APIs REST em Java na CASSE." },
    ],
  },
];

export const services = [
  {
    title: "Interfaces web",
    icon: "layout" as const,
    text: "Telas em React e Next.js que guiam o usuário até a próxima ação, no celular e no computador.",
    example: "Footly",
    slug: "footly",
  },
  {
    title: "APIs e bancos de dados",
    icon: "database" as const,
    text: "Modelagem e regras de negócio perto dos dados: saldo, histórico e permissões que não se perdem.",
    example: "Estoqueria",
    slug: "estoqueria",
  },
  {
    title: "Automação e integrações",
    icon: "workflow" as const,
    text: "Pagamento, hardware e serviços externos ligados em um fluxo que a equipe consegue acompanhar.",
    example: "FastPhoto",
    slug: "fast-photo",
  },
  {
    title: "Sites com painel",
    icon: "globe" as const,
    text: "Sites rápidos, com SEO técnico e um painel para o próprio cliente publicar conteúdo.",
    example: "Claraboia Arquitetura",
    slug: "claraboia-arquitetura",
  },
];

export const contactTopics = [
  { title: "Site ou landing page", detail: "Apresentar um negócio e gerar contato" },
  { title: "Sistema sob medida", detail: "Painel, cadastro e regras do seu processo" },
  { title: "Automação", detail: "Integrar pagamentos, APIs e equipamentos" },
  { title: "Produto do zero", detail: "Da ideia à primeira versão no ar" },
];

export type Hackathon = {
  event: string;
  year: string;
  challenge: string;
  project: string;
  projectSlug?: string;
  nominee?: boolean;
  summary: string;
  built: string[];
  stack: string[];
  url?: string;
};

export const spaceApps = {
  event: "NASA International Space Apps Challenge",
  team: "MoonMonkeys",
  city: "Aracaju",
  photos: [
    {
      src: "/profile/space-apps-1.webp",
      alt: "Gustavo programando no NASA Space Apps com o crachá de participante",
      width: 800,
      height: 1000,
    },
    {
      src: "/profile/space-apps-2.webp",
      alt: "Gustavo concentrado no notebook durante o hackathon",
      width: 700,
      height: 700,
    },
  ],
};

export const hackathons: Hackathon[] = [
  {
    event: "NASA Space Apps",
    year: "2025",
    challenge: "A World Away: Hunting for Exoplanets with AI",
    project: "Exoplorer",
    projectSlug: "exoplorer",
    summary:
      "Plataforma que usa aprendizado de máquina para dizer se um corpo celeste é candidato a exoplaneta, com um mapa 3D do catálogo da NASA.",
    built: [
      "Modelo treinado com os dados KOI (Kepler) e TOI (TESS), com 85,45% de acurácia.",
      "Previsão por formulário ou por upload de CSV com vários candidatos.",
      "Mapa 3D dos exoplanetas e modos de leitura técnico e educativo.",
    ],
    stack: ["Next.js", "React", "Three.js", "Machine learning"],
    url: "https://www.spaceappschallenge.org/2025/find-a-team/moonmonkeys2/?tab=project",
  },
  {
    event: "NASA Space Apps",
    year: "2024",
    challenge: "Leveraging Earth Observation Data for Informed Agricultural Decision-Making",
    project: "AgriTech",
    nominee: true,
    summary:
      "Sensor de solo e aplicação web para o produtor acompanhar a lavoura e decidir com dados de clima da NASA.",
    built: [
      "Protótipo de hardware em Arduino com sensores de umidade, temperatura e luz.",
      "Painel web com alertas e médias móveis cruzando os sensores com APIs da NASA.",
    ],
    stack: ["Arduino", "Figma", "APIs da NASA", "Open-Meteo"],
    url: "https://www.spaceappschallenge.org/nasa-space-apps-2024/find-a-team/moonmonkeys1/?tab=project",
  },
  {
    event: "Hackathon For Education",
    year: "2024",
    challenge: "Facilitar e democratizar o ensino de línguas estrangeiras",
    project: "GringoAI",
    summary:
      "Proposta de plataforma de idiomas com IA em que o aluno escolhe o ambiente, a situação e com quem quer conversar, praticando em cenários do dia a dia.",
    built: [
      "Conversas com IA em situações reais, como restaurante, aeroporto ou trabalho, no idioma escolhido.",
      "Feedback durante a conversa, com sugestões de fala e relatório das maiores dificuldades.",
      "Painel para o professor acompanhar o progresso e as interações de cada aluno.",
    ],
    stack: ["IA generativa", "Educação"],
  },
  {
    event: "NASA Space Apps",
    year: "2023",
    challenge: "Habitable Exoplanets: Creating Worlds Beyond Our Own",
    project: "Project Exoplanets",
    nominee: true,
    summary:
      "Site para montar um exoplaneta habitável a partir de dados reais da NASA e ver como ele seria, com ajuda de IA.",
    built: [
      "Parâmetros limitados pelo catálogo de exoplanetas da NASA: água, raio, massa, órbita e temperatura.",
      "Modelo 3D do planeta, imagens geradas por IA e comparação com a Terra.",
    ],
    stack: ["React", "Java", "Python", "IA generativa"],
    url: "https://www.spaceappschallenge.org/2023/find-a-team/moonmonkeys/?tab=project",
  },
];
