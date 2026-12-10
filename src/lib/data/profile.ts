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
  icon: "gamepad" | "trophy" | "camera" | "boxes";
  summary: string;
  stack: string[];
  note: string;
  url?: string;
  flowTitle: string;
  flow: { title: string; detail: string }[];
  problem: string;
  solution: string;
};

export const featuredWorks: FeaturedWork[] = [
  {
    slug: "footly",
    title: "Footly",
    category: "Produto & jogos",
    status: "Beta no ar",
    icon: "gamepad",
    summary:
      "Arena de minigames de futebol com desafio diário, modo infinito, ranking e sequência diária, alimentada por uma base de mais de 2.300 jogadores.",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Web scraping", "Vercel"],
    note: "footly.com.br",
    url: "https://footly.com.br",
    flowTitle: "Por onde o palpite passa",
    flow: [
      { title: "Navegador", detail: "Envia só o nome do atleta" },
      { title: "Supabase", detail: "Sessão ligada à conta" },
      { title: "PostgreSQL", detail: "Função confere a tentativa" },
      { title: "Pistas", detail: "Só o que pode ser visto" },
    ],
    problem:
      "No desafio diário todo mundo tenta descobrir o mesmo jogador. Se a resposta viesse junto com a página, bastava abrir o navegador para acabar com a brincadeira.",
    solution:
      "A resposta mora no servidor: uma função no PostgreSQL confere cada tentativa e devolve só as pistas liberadas. Uma API própria coleta, valida e normaliza os jogadores sem criar duplicidades.",
  },
  {
    slug: "neccup-system",
    title: "NECCUP",
    category: "Sistema & esporte",
    status: "No ar",
    icon: "trophy",
    summary:
      "Plataforma oficial do campeonato de Fut7: placar ao vivo, tabela, atletas e o histórico de cada edição num só sistema.",
    stack: ["Next.js", "TypeScript", "Firebase", "Firestore"],
    note: "neccup.com.br",
    url: "https://www.neccup.com.br",
    flowTitle: "Por onde o lance passa",
    flow: [
      { title: "Painel", detail: "Organização registra o lance" },
      { title: "Firestore", detail: "Edições, partidas e atletas" },
      { title: "Regulamento", detail: "Cartões e suspensões" },
      { title: "Site público", detail: "Placar e classificação" },
    ],
    problem:
      "Liga e Copa têm regras disciplinares próprias. Na virada para o mata-mata os cartões zeram, mas uma suspensão pendente pode continuar valendo.",
    solution:
      "Cartões contados por competição, chaveamento que segue o regulamento e um único modelo de dados servindo a mesa da organização e quem acompanha de fora.",
  },
  {
    slug: "fast-photo",
    title: "FastPhoto",
    category: "Integração & hardware",
    status: "Projeto para cliente",
    icon: "camera",
    summary:
      "Totem de fotos que liga a escolha do formato, o pagamento na maquininha e a impressão no local em um único pedido.",
    stack: ["Next.js", "Node.js", "Prisma", "PostgreSQL", "Socket.IO"],
    note: "painel.fastphoto.com.br",
    url: "https://painel.fastphoto.com.br/",
    flowTitle: "Por onde o pedido passa",
    flow: [
      { title: "Totem", detail: "Formato e foto escolhidos" },
      { title: "Mercado Pago", detail: "Pix ou maquininha Point" },
      { title: "Socket.IO", detail: "Servidor chama o agente" },
      { title: "Impressora", detail: "Status volta ao painel" },
    ],
    problem:
      "A tela do totem, a cobrança na maquininha e uma impressora ligada por USB a outro computador precisavam aparecer como um único pedido para o operador.",
    solution:
      "A confirmação do pagamento libera a impressão. Um agente local em Node.js recebe o trabalho, fala com o driver e devolve o resultado, separando pagamento aprovado de foto impressa.",
  },
  {
    slug: "stockfy",
    title: "StockFy",
    category: "Gestão & dados",
    status: "Código aberto",
    icon: "boxes",
    summary:
      "Sistema de estoque multiempresa que acompanha entradas, saídas e o saldo de cada variação de produto.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    note: "Código no GitHub.",
    flowTitle: "Por onde a movimentação passa",
    flow: [
      { title: "Painel", detail: "Entrada ou saída por SKU" },
      { title: "Prisma", detail: "Consulta no escopo da empresa" },
      { title: "PostgreSQL", detail: "Saldo e histórico juntos" },
      { title: "Variação", detail: "Saldo próprio por cor e tamanho" },
    ],
    problem:
      "Camiseta preta M e preta G aparecem com o mesmo nome no catálogo. Saber o total de camisetas diz pouco sobre a próxima unidade que dá para vender.",
    solution:
      "O saldo pertence à variação. A movimentação grava quantidade e autor na mesma transação que atualiza o estoque, e uma saída maior que o saldo é recusada antes de gravar.",
  },
];

export type LiveProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  domain: string;
  screen: string;
  mobile?: string;
  url?: string;
};

export const liveProjects: LiveProject[] = [
  {
    slug: "footly",
    title: "Footly",
    category: "Arena de jogos de futebol",
    description:
      "Desafios diários, palpites e rankings para disputar com a torcida.",
    stack: ["React", "TypeScript", "Supabase"],
    domain: "footly.com.br",
    screen: "/work/screens/footly.webp",
    mobile: "/work/mobile/footly.jpg",
    url: "https://footly.com.br",
  },
  {
    slug: "neccup-system",
    title: "NECCUP",
    category: "Plataforma de campeonato",
    description:
      "Placares ao vivo, tabelas, atletas e o histórico de cada edição do Fut7.",
    stack: ["Next.js", "Firebase", "Firestore"],
    domain: "neccup.com.br",
    screen: "/work/screens/neccup-2026.webp",
    mobile: "/work/mobile/neccup.jpg",
    url: "https://www.neccup.com.br",
  },
  {
    slug: "rafaela-arquiteta",
    title: "Rafaela Andrade",
    category: "Portfólio de arquitetura",
    description:
      "Fotografias de interiores e galerias por projeto para uma arquiteta.",
    stack: ["Next.js", "TypeScript", "Firebase"],
    domain: "arqrafaelaandrade.com",
    screen: "/work/screens/rafaela.webp",
    mobile: "/work/mobile/rafaela.jpg",
    url: "https://www.arqrafaelaandrade.com/",
  },
  {
    slug: "claraboia-arquitetura",
    title: "Claraboia Arquitetura",
    category: "Site com painel",
    description:
      "Portfólio do escritório com painel para a equipe publicar o próprio acervo.",
    stack: ["Next.js", "Supabase", "Tailwind CSS"],
    domain: "claraboia · site",
    screen: "/work/screens/claraboia.webp",
  },
  {
    slug: "fast-photo",
    title: "FastPhoto",
    category: "Totem de fotos",
    description:
      "Escolha do formato, pagamento na maquininha e impressão no local.",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    domain: "painel.fastphoto.com.br",
    screen: "/work/screens/fastphoto.webp",
    url: "https://painel.fastphoto.com.br/",
  },
  {
    slug: "stockfy",
    title: "StockFy",
    category: "Gestão de estoque",
    description: "Entradas, saídas e saldo de cada variação de produto.",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    domain: "stockfy · painel",
    screen: "/work/screens/stockfy.webp",
  },
  {
    slug: "exoplorer",
    title: "Exoplorer",
    category: "Projeto em equipe · MoonMonkeys",
    description:
      "Explorador de exoplanetas com dados de missões espaciais e visualizações.",
    stack: ["Next.js", "React", "Three.js"],
    domain: "exoplorer",
    screen: "/work/screens/exoplorer.webp",
  },
  {
    slug: "sporthub",
    title: "SportHub",
    category: "Projeto em equipe",
    description: "Encontrar quadras esportivas e reservar um horário.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    domain: "sporthub",
    screen: "/work/screens/sporthub.webp",
  },
];

export const publicRepos = [
  {
    name: "stockfy",
    title: "StockFy",
    description:
      "Sistema de estoque multiempresa em Next.js, Prisma e PostgreSQL, com saldo por variação de produto.",
    stack: ["TypeScript", "Next.js", "Prisma"],
  },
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

export type TimelineKind = "trabalho" | "mentoria";

export type TimelineItem = {
  slug: string;
  title: string;
  org: string;
  kind: TimelineKind;
  start: [number, number]; // ano e mês (1-12)
  end?: [number, number];
  current?: boolean;
  where: string;
  bullets: string[];
  link?: string;
};

export const timeline: TimelineItem[] = [
  {
    slug: "casse",
    title: "Software Engineer II",
    org: "CASSE",
    kind: "trabalho",
    start: [2025, 2],
    end: [2025, 9],
    where: "Caixa de Assistência dos Empregados do Banese · Aracaju, presencial",
    bullets: [
      "Projetei e desenvolvi APIs em Java e C#, integrando os sistemas de negócio da instituição.",
      "Construí automações em Python que reduziram trabalho manual e aumentaram a precisão dos processos.",
      "Usei SQL para análise, validação de dados e otimização de desempenho dos sistemas.",
      "Trabalhei com times de outras áreas e ajudei a elevar os padrões de código e boas práticas.",
    ],
  },
  {
    slug: "banese-rpa-2",
    title: "Software Engineer II · RPA",
    org: "Banese",
    kind: "trabalho",
    start: [2024, 3],
    end: [2025, 2],
    where: "Banco do Estado de Sergipe · Aracaju, presencial",
    bullets: [
      "Foco em automação de processos, otimizando fluxos e aumentando a eficiência operacional.",
      "Desenvolvi e mantive robôs de RPA que reduziram esforço manual e erros.",
      "Resolvi desafios técnicos junto ao time e melhorei continuamente a qualidade do código.",
    ],
  },
  {
    slug: "banese-rpa-1",
    title: "Software Engineer · RPA",
    org: "Banese · BaneseLabs",
    kind: "trabalho",
    start: [2023, 2],
    end: [2024, 2],
    where: "Programa de formação em desenvolvimento do Banese",
    bullets: [
      "Fui selecionado para o BaneseLabs, programa de formação em desenvolvimento de software.",
      "Ganhei experiência prática com Python, aplicando boas práticas e padrões de código.",
      "Desenvolvi soluções de RPA para automatizar processos do banco.",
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

export const education = {
  course: "Bacharelado em Ciência da Computação",
  school: "Universidade Tiradentes (Unit)",
  period: "jan/2021 — jul/2025",
};

export const certifications = [
  { title: "Next.js", issuer: "Rocketseat", date: "mar 2026" },
  { title: "Next.js — Pet Shop", issuer: "Rocketseat", date: "jan 2026" },
  { title: "Arquitetura de Software e Padrão MVC", issuer: "Rocketseat", date: "dez 2025" },
  { title: "Design de código", issuer: "Rocketseat", date: "dez 2025" },
  { title: "Explorando o framework Flask", issuer: "Rocketseat", date: "ago 2025" },
  { title: "Fundamentos do Next.js", issuer: "Rocketseat", date: "jun 2025" },
  {
    title: "Essentials Automation 2024",
    issuer: "Automation Anywhere",
    date: "mai 2025",
    highlight: true,
  },
  { title: "Fundamentos do Spring Boot", issuer: "Rocketseat", date: "fev 2025" },
  { title: "Fundamentos de Java", issuer: "Rocketseat", date: "fev 2025" },
  {
    title: "Mentor dos Cursos de TI 2023.2",
    issuer: "Universidade Tiradentes",
    date: "dez 2023",
  },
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
        where: "NECCUP, StockFy, FastPhoto, Claraboia e este portfólio.",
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
        where: "Regras e ranking do Footly, estoque do StockFy, pedidos do FastPhoto.",
      },
      { name: "SQL", where: "Análise, validação e otimização de dados na CASSE." },
      { name: "Supabase", where: "Login com Google e progresso do Footly." },
      { name: "Firebase", where: "Firestore e Auth da NECCUP e painel deste site." },
      { name: "Node.js", where: "Agente local de impressão do FastPhoto." },
      { name: "Prisma", where: "Modelagem multiempresa do StockFy." },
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
      { name: "Spring Boot", where: "Formação na Rocketseat.", tag: "estudo" },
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
    example: "StockFy",
    slug: "stockfy",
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
