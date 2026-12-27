import type { Project } from "@/types/project";

// Old database entries replaced by a project that changed its name.
// The matching redirect lives in next.config.ts.
export const retiredSlugs = ["stockfy"];

// Shown from the code until they are registered in the database by the seed script.
export const codeProjects: Project[] = [
  {
    title: "Estoqueria",
    slug: "estoqueria",
    shortDescription:
      "Controle de estoque para lojas que vendem produto com cor, tamanho e modelo, com etiquetas e aviso de reposição.",
    fullDescription:
      "Na Estoqueria, cada variação tem código, saldo e histórico próprios. A loja lança entradas, vendas e contagens com leitor USB ou pela câmera do celular, imprime etiquetas e traz os produtos que já estão em uma planilha.\n\nDesenvolvi o produto inteiro: site, aplicativo, regras de estoque, permissões da equipe e cobrança por assinatura. Ele começou como StockFy e foi refeito com nome, visual e códigos novos.",
    tags: ["Sistemas", "Gestão de estoque"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    coverImage: "/work/estoqueria.webp",
    galleryImages: [
      "/work/screens/estoqueria-painel.webp",
      "/work/estoqueria-produtos.webp",
    ],
    featured: true,
    createdAt: Date.UTC(2026, 11, 26, 12),
  },
  {
    title: "IdleNav",
    slug: "idlenav",
    shortDescription:
      "Aplicativo para Mac que abre até quatro contas do mesmo jogo de navegador lado a lado, cada uma com o próprio login.",
    fullDescription:
      "Cada jogo vira uma pasta com até quatro contas. Elas aparecem em grade, podem ser ocultadas sem fechar e voltam com o login salvo quando o aplicativo abre de novo.\n\nDesenvolvi a interface, o isolamento das sessões e a recuperação automática: uma tela que trava ou perde a conexão tenta voltar sozinha, em intervalos maiores a cada falha.",
    tags: ["Aplicativos", "Desktop", "Jogos"],
    stack: ["Electron", "JavaScript", "Node.js"],
    coverImage: "/work/idlenav-app.webp",
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2026, 10, 10, 12),
  },
  {
    title: "CrossPlay",
    slug: "crossplay",
    shortDescription:
      "Aplicativo nativo de Mac que reúne em uma biblioteca os jogos de Windows instalados pela Steam.",
    fullDescription:
      "O CrossPlay encontra os jogos instalados no ambiente Windows do Mac, mostra as capas e abre cada um pelo botão Jogar. É um protótipo de uso local e depende de um ambiente de compatibilidade já instalado.\n\nDesenvolvi a interface em SwiftUI e o núcleo em Swift, que lê os arquivos locais da Steam, acompanha a sessão aberta e encerra somente o ambiente certo. Os dois têm testes automatizados.",
    tags: ["Aplicativos", "Desktop", "Jogos"],
    stack: ["Swift", "SwiftUI", "Swift Testing"],
    coverImage: "/work/crossplay-app.webp",
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2026, 9, 10, 12),
  },
];

export const portfolioProjects: Project[] = [
  ...codeProjects,
  {
    title: "Footly",
    slug: "footly",
    shortDescription:
      "Uma arena de jogos de futebol com desafios diários, palpites e rankings para disputar com a torcida.",
    fullDescription:
      "No Footly, a carreira de um atleta pode virar uma pista, uma foto desfocada ou uma pergunta contra o relógio. Os jogos usam o mesmo catálogo de jogadores, clubes e ligas.\n\nDesenvolvi a interface em React e as regras de pontuação no PostgreSQL. O progresso acompanha a conta, então quem começa uma partida no celular pode retomá-la no computador.",
    tags: ["Jogos", "Futebol"],
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL"],
    coverImage: "/work/footly.webp",
    galleryImages: [],
    liveUrl: "https://footly.com.br",
    featured: true,
    createdAt: Date.UTC(2026, 8, 17, 12),
  },
  {
    title: "NECCUP",
    slug: "neccup-system",
    shortDescription:
      "A plataforma oficial do campeonato de Fut7 reúne placares ao vivo, tabelas, atletas e o histórico de cada edição.",
    fullDescription:
      "Durante a rodada, a organização registra os lances e a torcida acompanha as partidas. O mesmo sistema guarda a classificação, as estatísticas de cada atleta e o histórico das edições.\n\nImplementei o site público e o painel da organização em Next.js e Firebase. As regras da Liga e da Copa Cangaço orientam a formação do mata-mata, a contagem de cartões e as suspensões.",
    tags: ["Sistemas", "Futebol"],
    stack: ["Next.js", "TypeScript", "Firebase", "Firestore"],
    coverImage: "/work/neccup.webp",
    galleryImages: [],
    liveUrl: "https://www.neccup.com.br",
    featured: true,
    createdAt: Date.UTC(2025, 11, 3, 12),
  },
  {
    title: "FastPhoto",
    slug: "fast-photo",
    shortDescription:
      "Totem de fotos que conecta a escolha do formato, o pagamento na maquininha e a impressão no local.",
    fullDescription:
      "O pedido começa na tela do totem e termina na impressora. Integrei o pagamento, o registro do pedido e a fila de impressão para que o operador acompanhe cada etapa.\n\nO painel em Next.js concentra formatos, pedidos e totens. Um agente local no computador da impressora recebe o trabalho e devolve o status ao painel.",
    tags: ["Automação", "Sistemas"],
    stack: ["Next.js", "Node.js", "Prisma", "PostgreSQL"],
    coverImage: "/work/fastphoto.webp",
    liveUrl: "https://painel.fastphoto.com.br/",
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2026, 3, 1, 12),
  },
  {
    title: "Claraboia Arquitetura",
    slug: "claraboia-arquitetura",
    shortDescription:
      "Portfólio de arquitetura com galerias de projetos e um painel para o escritório atualizar o próprio acervo.",
    fullDescription:
      "O site apresenta as arquitetas e organiza os trabalhos residenciais, comerciais e de interiores. Cada projeto tem uma página própria para as imagens e a descrição.\n\nConstruí a área de administração para que o escritório publique projetos, vincule as arquitetas responsáveis e acompanhe as mensagens de contato.",
    tags: ["Websites", "Arquitetura"],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    coverImage: "/work/claraboia-arquitetura.webp",
    galleryImages: ["/work/claraboia-identidade.webp"],
    featured: false,
    createdAt: Date.UTC(2026, 2, 6, 12),
  },
  {
    title: "Exoplorer",
    slug: "exoplorer",
    shortDescription:
      "Explorador de exoplanetas com dados de missões espaciais e visualizações interativas.",
    fullDescription:
      "Integrei a equipe MoonMonkeys, que construiu o Exoplorer para aproximar estudantes e entusiastas de astronomia dos dados sobre mundos fora do Sistema Solar.\n\nA aplicação apresenta catálogos de candidatos a exoplanetas, visualizações e conteúdo educativo. O projeto reúne Next.js, React e Three.js.",
    tags: ["Ciência", "Trabalho em equipe"],
    stack: ["Next.js", "React", "Three.js"],
    coverImage: "/work/exoplorer.webp",
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2025, 9, 4, 12),
  },
  {
    title: "Rafaela Arquiteta",
    slug: "rafaela-arquiteta",
    shortDescription:
      "Portfólio da arquiteta Rafaela Andrade, com fotografias de interiores e galerias por projeto.",
    fullDescription:
      "Desenvolvi o site para apresentar o trabalho de Rafaela Andrade em arquitetura de interiores. Cada projeto tem sua própria seleção de fotografias.\n\nO visitante pode navegar pelo acervo, conhecer os serviços do escritório e entrar em contato com a arquiteta.",
    tags: ["Websites", "Arquitetura"],
    stack: ["Next.js", "TypeScript", "Firebase", "Supabase"],
    galleryImages: ["/work/rafaela-alma.webp", "/work/rafaela-bruma.webp"],
    coverImage: "/work/rafaela-arquiteta.webp",
    liveUrl: "https://www.arqrafaelaandrade.com/",
    featured: false,
    createdAt: Date.UTC(2026, 0, 28, 12),
  },
  {
    title: "SportHub",
    slug: "sporthub",
    shortDescription:
      "Projeto em equipe para encontrar quadras esportivas e reservar um horário. Trabalhei no front-end.",
    fullDescription:
      "No SportHub, o jogador encontra centros esportivos, consulta quadras e escolhe quando jogar. Os estabelecimentos gerenciam quadras e horários no mesmo produto.\n\nFiz parte da equipe de desenvolvimento e trabalhei nas interfaces de login, perfil e estabelecimentos em Next.js e React.",
    tags: ["Sistemas", "Esportes", "Trabalho em equipe"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    coverImage: "/work/sporthub.webp",
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2024, 7, 19, 12),
  },
];

// These entries originally described services, without a named product or client.
export const seedProjects: Project[] = [
  {
    title: "Landing page para SaaS",
    slug: "landing-premium-saas",
    shortDescription:
      "Escopo do portfólio original para apresentar um produto, explicar a oferta e abrir uma conversa comercial.",
    fullDescription:
      "Este formato reúne a apresentação do produto, a organização do conteúdo e as chamadas para contato em uma página. O trabalho inclui imagens responsivas, metadados de compartilhamento, sitemap e animações de interface.",
    tags: ["Escopos de serviço", "Landing pages"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2026, 0, 28, 12),
  },
  {
    title: "Sistema interno com painel administrativo",
    slug: "sistema-interno-admin-crud",
    shortDescription:
      "Escopo para equipes que precisam cadastrar, consultar e revisar registros em uma área de acesso restrito.",
    fullDescription:
      "Este formato combina autenticação, permissões, busca, filtros e upload de arquivos. A interface informa o estado de cada operação, e os dados passam por validação no formulário e no servidor.",
    tags: ["Escopos de serviço", "Sistemas"],
    stack: ["Next.js", "Firebase Auth", "Firestore", "Zod", "React Hook Form"],
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2026, 0, 28, 12),
  },
  {
    title: "Automação e integrações",
    slug: "automacao-e-integracoes",
    shortDescription:
      "Escopo para conectar sistemas e tirar da rotina as tarefas repetitivas de copiar, conferir e encaminhar dados.",
    fullDescription:
      "O trabalho começa pelo mapeamento das etapas manuais. O fluxo ganha integrações entre APIs, validação de entradas e logs para a equipe identificar o que passou por cada etapa.",
    tags: ["Escopos de serviço", "Automação"],
    stack: ["Node.js", "APIs REST", "Firestore"],
    galleryImages: [],
    featured: false,
    createdAt: Date.UTC(2026, 0, 28, 12),
  },
];

export function isLegacyProject(slug: string) {
  return seedProjects.some((project) => project.slug === slug);
}
