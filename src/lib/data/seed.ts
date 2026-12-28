import type { Project } from "@/types/project";

// Old database entries replaced by a project that changed its name.
// The matching redirect lives in next.config.ts.
export const retiredSlugs = ["stockfy"];

// Uploads kept on this storage are gone, but old database entries still list them.
export const retiredImageHost = "puxvswjdvozphjvznebh.supabase.co";

// Repositories that became private: their links answer 404 to visitors.
export const privateRepos = [
  "https://github.com/GugaAAndrade/neccup-site",
  "https://github.com/GugaAAndrade/fast-photo",
];

// Shown from the code until they are registered in the database by the seed script.
export const codeProjects: Project[] = [
  {
    title: "Estoqueria",
    slug: "estoqueria",
    shortDescription:
      "Controle de estoque para lojas que vendem por cor, tamanho e modelo: cada variação tem saldo, código e previsão de quando acaba.",
    fullDescription:
      "Desenvolvi o produto inteiro: site, aplicativo, regras de estoque, permissões da equipe e cobrança por assinatura. A loja traz a planilha que já tem, imprime as etiquetas e passa a lançar vendas, entradas e contagens pelo leitor USB ou pela câmera do celular.\n\nCom o ritmo de venda e o prazo do fornecedor, o sistema avisa o que repor antes de faltar e monta o pedido.",
    tags: ["Sistemas", "Gestão de estoque"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    coverImage: "/work/estoqueria.webp",
    galleryImages: ["/work/screens/estoqueria-painel.webp"],
    featured: true,
    createdAt: Date.UTC(2026, 11, 26, 12),
  },
  {
    title: "IdleNav",
    slug: "idlenav",
    shortDescription:
      "Aplicativo para Mac que mantém até quatro contas do mesmo jogo abertas lado a lado, cada uma com o próprio login e recuperação automática.",
    fullDescription:
      "Desenvolvi a interface, o isolamento das sessões, a recuperação automática e o controle de desempenho.\n\nCada jogo vira uma pasta com até quatro contas. Elas aparecem em grade, podem ser ocultadas sem fechar e voltam com o login salvo quando o aplicativo abre de novo. Som, zoom, memória e estado são controlados conta por conta.",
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
      "Aplicativo nativo de Mac que encontra os jogos de Windows instalados pela Steam e abre cada um com um clique.",
    fullDescription:
      "Desenvolvi a interface em SwiftUI e o núcleo em Swift, que lê os arquivos locais da Steam, monta a biblioteca com as capas, abre o jogo e acompanha a sessão até o fim.\n\nÉ um protótipo de uso local e depende de um ambiente de compatibilidade já instalado.",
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
      "Uma arena de jogos de futebol com desafio novo todo dia, ranking conferido no servidor e uma base de 6.227 atletas.",
    fullDescription:
      "Construí a arena inteira: os jogos, o catálogo de atletas, clubes e ligas, o ranking semanal, as conquistas e o salvamento por conta. A carreira de um atleta pode virar uma pista, uma foto desfocada ou uma casa do Bingo, porque todos os jogos bebem da mesma base.\n\nO ranking recebe resultados conferidos no servidor, e quem começa uma partida no celular pode terminar no computador.",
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
      "A plataforma oficial de um campeonato de Fut7 com 18 times: placar ao vivo, súmula, tabela, mata-mata e suspensões calculadas pelo regulamento.",
    fullDescription:
      "Implementei o site público e o painel da organização. Durante a rodada, a mesa registra gols e cartões, e a torcida acompanha o placar, a classificação e a artilharia.\n\nPor trás da tabela está o regulamento: vagas, playoffs, cartões por competição e suspensões. O mesmo sistema guarda o histórico das edições e a trajetória de cada atleta.",
    tags: ["Sistemas", "Futebol"],
    stack: ["Next.js", "TypeScript", "Firebase", "Firestore"],
    coverImage: "/work/screens/neccup-novo.webp",
    galleryImages: [],
    liveUrl: "https://www.neccup.com.br",
    featured: true,
    createdAt: Date.UTC(2025, 11, 3, 12),
  },
  {
    title: "FastPhoto",
    slug: "fast-photo",
    shortDescription:
      "Totem de fotos que vai da escolha do formato ao papel na mão: edição na tela, Pix ou maquininha e impressão na hora.",
    fullDescription:
      "Integrei o caminho inteiro: a edição da foto no totem, a cobrança por Pix ou maquininha, a fila de impressão e o painel de quem opera.\n\nNo painel ficam os formatos, os preços, as molduras, os totens e o faturamento. No computador da cabine, um agente recebe cada trabalho, manda para a impressora e devolve o resultado.",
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
      "Site de arquitetura com um painel em que o escritório monta a página de cada obra: seções, ficha, plantas e autoria.",
    fullDescription:
      "Construí o site público e o painel. No site, cada obra abre em tela cheia e segue com galerias, ficha técnica e créditos.\n\nNo painel, o escritório publica projetos, cria seções, vincula as arquitetas responsáveis, escolhe o que vai para a capa e lê as mensagens de contato.",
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
      "Plataforma de exoplanetas criada no NASA Space Apps: catálogo com filtros, universo em 3D e previsão a partir de medidas.",
    fullDescription:
      "Integrei a equipe MoonMonkeys, que construiu o Exoplorer para aproximar estudantes e pesquisadores dos mundos fora do Sistema Solar.\n\nA plataforma reúne busca por massa, raio e temperatura, um mapa em 3D, telas para treinar e consultar um modelo e uma área que explica como as missões Kepler e TESS encontram planetas.",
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
      "Portfólio de arquitetura de interiores em que cada obra tem a própria composição de fotos.",
    fullDescription:
      "Desenvolvi o site que apresenta o trabalho de Rafaela Andrade em arquitetura de interiores, do acervo à página de cada obra.\n\nO visitante filtra os projetos, lê o conceito, amplia as fotografias e encontra o caminho para falar com a arquiteta.",
    tags: ["Websites", "Arquitetura"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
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
      "Projeto em equipe para encontrar uma quadra e reservar um horário que está mesmo livre. Trabalhei no front-end.",
    fullDescription:
      "Fiz parte da equipe de desenvolvimento e trabalhei nas interfaces de login, perfil e estabelecimentos, em Next.js e React.\n\nO jogador procura pelo esporte, escolhe a data e reserva com o grupo. O estabelecimento cadastra as quadras e controla os horários no mesmo produto.",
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
