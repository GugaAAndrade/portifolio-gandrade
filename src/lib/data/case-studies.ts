type CaseStudy = {
  role: string;
  // card: cover for the archive when the screen would be cropped there.
  screen: { src: string; caption: string; card?: string };
  question: string;
  challenge: string;
  decisions: { title: string; detail: string }[];
  workflow: { title: string; detail: string }[];
  implementation: string;
};

export const caseStudies: Readonly<Record<string, CaseStudy | undefined>> = {
  footly: {
    screen: {
      src: "/work/screens/footly.webp",
      caption: "Footly — arena de jogos e desafio Quem é o Jogador?",
    },
    role: "Desenvolvimento de produto",
    question: "Como fazer um palpite valer o mesmo para toda a torcida?",
    challenge:
      "No desafio diário, todo mundo tenta descobrir o mesmo jogador. Se a resposta sair junto com a página, basta abrir o navegador para acabar com a brincadeira. E, se cada dispositivo calcular seus próprios pontos, o ranking perde o sentido.",
    decisions: [
      {
        title: "O servidor conhece a resposta",
        detail:
          "O navegador envia o nome do atleta. Uma função no PostgreSQL confere a tentativa e devolve as pistas que o jogador pode ver naquele momento. A resposta completa aparece no fim da partida.",
      },
      {
        title: "Uma carreira alimenta vários jogos",
        detail:
          "Atletas, clubes e ligas vivem em um catálogo compartilhado. A passagem de um jogador por um clube pode virar pista de carreira, preencher a grade ou resolver uma conexão entre times.",
      },
    ],
    workflow: [
      {
        title: "Escolher o desafio",
        detail: "A conta recebe a partida do dia.",
      },
      {
        title: "Arriscar um nome",
        detail: "Idade, clube e camisa ajudam no próximo palpite.",
      },
      {
        title: "Fechar o placar",
        detail: "O resultado validado entra no histórico da conta.",
      },
    ],
    implementation:
      "React organiza os modos de jogo em uma arena comum. O Supabase associa a sessão às partidas e o PostgreSQL guarda tentativas, pontuação e progresso para que a mesma conta continue jogando em outro aparelho.",
  },
  estoqueria: {
    screen: {
      src: "/work/screens/estoqueria.webp",
      card: "/work/estoqueria.webp",
      caption: "Tela de reposição com a loja de exemplo do próprio sistema.",
    },
    role: "Desenvolvimento de produto full stack",
    question: "Qual peça vai faltar antes de a entrega chegar?",
    challenge:
      "Uma camiseta azul M e uma branca G têm o mesmo nome, mas não acabam no mesmo dia. Saber o total de camisetas diz pouco para quem está no balcão ou precisa fechar o pedido com o fornecedor.",
    decisions: [
      {
        title: "O código se explica",
        detail:
          "CAMBAS-AZU-M é a camiseta básica, azul, tamanho M. O sistema monta o código a partir do nome e das opções do produto, e a loja que já tem os seus pode continuar com eles.",
      },
      {
        title: "Duas vendas da última peça viram uma fila",
        detail:
          "Cada lançamento trava o item até terminar. Se duas pessoas vendem a última unidade ao mesmo tempo, a segunda já encontra o saldo atualizado.",
      },
    ],
    workflow: [
      {
        title: "Cadastrar ou importar",
        detail: "Cores e tamanhos geram as variações; a planilha também serve.",
      },
      {
        title: "Etiquetar e bipar",
        detail: "O leitor ou a câmera do celular encontra o item.",
      },
      {
        title: "Repor na hora certa",
        detail: "A sugestão junta o ritmo de venda e o prazo do fornecedor.",
      },
    ],
    implementation:
      "A aplicação usa Next.js, Prisma e PostgreSQL. Além do filtro em cada consulta, políticas no próprio banco separam os dados de cada empresa. O Stripe cuida das assinaturas, e o projeto tem testes de regras, de API e de interface.",
  },
  "neccup-system": {
    screen: {
      src: "/work/screens/neccup-2026.webp",
      caption:
        "Abertura da edição 2026, com a próxima partida e acesso à classificação.",
    },
    role: "Desenvolvimento full stack",
    question: "O que acontece com o cartão da última rodada?",
    challenge:
      "Na NECCUP, Liga e Copa têm regras disciplinares próprias. Na virada para o mata-mata, os cartões acumulados são zerados, mas uma suspensão pendente pode continuar valendo. A súmula precisa traduzir essa diferença para quem organiza a próxima partida.",
    decisions: [
      {
        title: "Cada competição mantém sua conta",
        detail:
          "Os cartões são separados por competição. O sistema acompanha o vermelho e o terceiro amarelo para aplicar a suspensão, inclusive quando a última rodada altera a disponibilidade de um atleta na fase seguinte.",
      },
      {
        title: "O chaveamento segue o regulamento",
        detail:
          "Os seis primeiros da Liga avançam direto. O playoff com a Copa Cangaço completa as duas vagas restantes. A Supercopa Lampião ainda prevê o caso em que a mesma equipe vence os dois títulos.",
      },
    ],
    workflow: [
      {
        title: "Registrar o lance",
        detail: "A organização atualiza a partida no painel.",
      },
      {
        title: "Acompanhar a rodada",
        detail: "A torcida consulta placares e estatísticas.",
      },
      {
        title: "Montar a próxima fase",
        detail: "Classificados e suspensões seguem a edição.",
      },
    ],
    implementation:
      "O painel e o site público compartilham o modelo de edições, partidas e atletas no Firestore. O Firebase Auth controla o acesso administrativo. As telas em Next.js atendem tanto a mesa da organização quanto quem acompanha de fora.",
  },
  "fast-photo": {
    screen: {
      src: "/work/screens/fastphoto.webp",
      caption: "Entrada do totem por código ou QR Code.",
    },
    role: "Desenvolvimento e integração",
    question: "Como uma confirmação de pagamento chega à impressora?",
    challenge:
      "O cliente escolhe a foto na tela do totem, a maquininha recebe a cobrança e o papel sai de um equipamento ligado por USB a outro computador. Para o operador, tudo isso precisa aparecer como um único pedido.",
    decisions: [
      {
        title: "A cobrança pertence ao pedido",
        detail:
          "O totem identifica a cabine e o formato escolhido. O pagamento pode seguir por QR Code Pix ou pelo terminal Point daquela cabine. A confirmação libera a etapa de impressão.",
      },
      {
        title: "A última etapa roda perto do papel",
        detail:
          "Um agente local em Node.js recebe o trabalho pela conexão com o servidor, envia o arquivo ao driver da impressora e informa o resultado. O painel consegue distinguir um pagamento aprovado de uma impressão concluída.",
      },
    ],
    workflow: [
      {
        title: "Montar a foto",
        detail: "O cliente escolhe o formato e edita a imagem.",
      },
      {
        title: "Confirmar o pedido",
        detail: "O Mercado Pago comunica a aprovação.",
      },
      {
        title: "Imprimir na cabine",
        detail: "O agente local devolve o estado do trabalho.",
      },
    ],
    implementation:
      "A aplicação em Next.js cuida do totem e do painel. Prisma e PostgreSQL registram os pedidos. Socket.IO liga o servidor ao agente de impressão instalado no computador da cabine.",
  },
  "claraboia-arquitetura": {
    screen: {
      src: "/work/screens/claraboia.webp",
      caption: "Página inicial do escritório Claraboia Arquitetura.",
    },
    role: "Desenvolvimento do site e do painel",
    question: "Como publicar uma obra feita a várias mãos?",
    challenge:
      "O escritório precisava organizar fotografias, textos e créditos de projetos diferentes entre si. Uma obra pode reunir várias arquitetas e pedir seções de imagens próprias. Manter o acervo exigia que o escritório pudesse editar cada uma dessas escolhas.",
    decisions: [
      {
        title: "Créditos ligados às arquitetas",
        detail:
          "O editor vincula uma ou mais profissionais a um projeto. A página pública consulta esses vínculos para mostrar os créditos com o perfil de cada arquiteta.",
      },
      {
        title: "A galeria acompanha a obra",
        detail:
          "O painel permite reunir imagens em seções com nome e texto e escolher o que entra em destaque na página inicial. O escritório também pode incluir ficha técnica e campos de detalhe em cada projeto.",
      },
    ],
    workflow: [
      {
        title: "Organizar o material",
        detail: "Textos e fotografias entram nas seções da obra.",
      },
      {
        title: "Atribuir a autoria",
        detail: "A equipe vincula os perfis responsáveis.",
      },
      {
        title: "Publicar no acervo",
        detail: "O projeto ganha uma página e pode ir para a capa.",
      },
    ],
    implementation:
      "O Next.js reúne a edição privada e as páginas públicas. No Supabase, os vínculos entre arquitetas e projetos preservam a autoria coletiva mesmo quando o acervo recebe novas obras.",
  },
  exoplorer: {
    screen: {
      src: "/work/screens/exoplorer.webp",
      caption: "Entrada da plataforma de exoplanetas da equipe MoonMonkeys.",
    },
    role: "Desenvolvimento com a equipe MoonMonkeys",
    question: "Como explorar um planeta que só conhecemos por medidas?",
    challenge:
      "Massa, raio e temperatura são bons pontos de partida para comparar exoplanetas. Para quem chega pela primeira vez, uma lista de números é uma porta de entrada difícil. A equipe MoonMonkeys reuniu o catálogo, a visualização e o material educativo em uma mesma experiência.",
    decisions: [
      {
        title: "Dois modos de leitura",
        detail:
          "Quem entra pode escolher a apresentação educativa ou técnica. A escolha fica guardada no navegador e adapta a linguagem de telas como a do catálogo.",
      },
      {
        title: "Escolher pela medida, explorar pela forma",
        detail:
          "É possível filtrar os registros por faixas de massa, raio e temperatura. Cada planeta do catálogo recebe uma representação em 3D, construída a partir do registro para facilitar a exploração visual.",
      },
    ],
    workflow: [
      {
        title: "Escolher um modo",
        detail: "A leitura pode ser educativa ou técnica.",
      },
      {
        title: "Filtrar o catálogo",
        detail: "Nome e limites físicos restringem a seleção.",
      },
      {
        title: "Explorar os mundos",
        detail: "Visualizações e conteúdo situam os dados das missões.",
      },
    ],
    implementation:
      "Trabalhei como desenvolvedor na equipe MoonMonkeys. O catálogo e os filtros usam React e Next.js. O Three.js, integrado pelo React Three Fiber, renderiza as representações dos planetas. As páginas educativas apresentam as missões Kepler e TESS.",
  },
  "rafaela-arquiteta": {
    screen: {
      src: "/work/screens/rafaela.webp",
      caption: "Projeto D.M., em Aracaju. Arquitetura de Rafaela Andrade.",
    },
    role: "Desenvolvimento do portfólio",
    question: "Como mostrar o todo e ainda deixar ver o detalhe?",
    challenge:
      "Uma vista ampla explica a relação entre os ambientes. Uma fotografia de perto revela o encontro de dois materiais. No portfólio de Rafaela Andrade, os dois tipos de imagem precisam conviver na mesma visita.",
    decisions: [
      {
        title: "A sequência de fotos muda por projeto",
        detail:
          "A galeria aceita composições em dupla, mosaico ou formato editorial. A mesma página pode abrir com uma vista maior e reservar outra escala para os detalhes seguintes.",
      },
      {
        title: "A imagem também tem espaço próprio",
        detail:
          "Ao abrir uma foto, o visitante vê a imagem ampliada. O acervo mantém uma página para cada obra, com categoria, conceito e informações de projeto ao lado da seleção fotográfica.",
      },
    ],
    workflow: [
      {
        title: "Percorrer o acervo",
        detail: "A capa identifica cada projeto de interiores.",
      },
      {
        title: "Conhecer a obra",
        detail: "Conceito e galeria dividem a página.",
      },
      {
        title: "Ver de perto",
        detail: "A fotografia escolhida se abre ampliada.",
      },
    ],
    implementation:
      "As rotas de projeto em Next.js usam um endereço próprio por obra. Os componentes em TypeScript recebem a seleção de imagens e o tipo de galeria, deixando o enquadramento editorial variar de uma ficha para outra.",
  },
  sporthub: {
    screen: {
      src: "/work/screens/sporthub.webp",
      caption: "Login dos jogadores e acesso para estabelecimentos.",
    },
    role: "Front-end em equipe",
    question: "A quadra está livre quando o grupo pode jogar?",
    challenge:
      "Jogadores procuram uma quadra em um dia específico. Os responsáveis pelo espaço conhecem os horários de funcionamento e as reservas já feitas. A interface precisa cruzar as duas agendas antes de deixar o grupo fechar o jogo.",
    decisions: [
      {
        title: "A data vem antes do horário",
        detail:
          "A tela cruza o dia da semana com os horários da quadra e as reservas já registradas. Os períodos ocupados aparecem desabilitados e o jogador escolhe entre os que ainda podem ser reservados.",
      },
      {
        title: "Jogadores e estabelecimentos têm entradas próprias",
        detail:
          "Uma conta de estabelecimento cadastra quadras e disponibiliza horários. Do outro lado, o perfil do jogador reúne as ações de busca e reserva junto aos grupos de que ele participa.",
      },
    ],
    workflow: [
      {
        title: "Encontrar a quadra",
        detail: "O jogador consulta centros esportivos.",
      },
      {
        title: "Combinar o horário",
        detail: "A data revela períodos livres e ocupados.",
      },
      {
        title: "Reservar com o grupo",
        detail: "A interface envia a escolha à API.",
      },
    ],
    implementation:
      "Minha atuação foi no front-end com Next.js e React. A interface em TypeScript consulta a API da equipe para obter quadras e reservas. Login, perfil e telas de estabelecimento dão acesso às ações de cada tipo de conta.",
  },
  idlenav: {
    screen: {
      src: "/work/screens/idlenav.webp",
      card: "/work/idlenav-app.webp",
      caption: "Quatro sessões independentes do mesmo jogo em uma janela.",
    },
    role: "Desenvolvimento do aplicativo",
    question: "Como manter quatro contas abertas sem perder nenhuma?",
    challenge:
      "Em um navegador comum, as abas do mesmo site dividem o login. Quem joga com mais de uma conta acaba com vários navegadores abertos, sem perceber quando um deles travou ou caiu.",
    decisions: [
      {
        title: "Cada conta tem a própria sessão",
        detail:
          "Cookies e armazenamento ficam separados por conta. Ocultar uma tela não recarrega a página, e fechar uma conta guarda o perfil para reabrir depois.",
      },
      {
        title: "A recuperação sabe a hora de parar",
        detail:
          "Quedas temporárias geram até três tentativas, com espera de 2, 4 e 8 minutos. Páginas bloqueadas ou que pedem login não são recarregadas sozinhas.",
      },
    ],
    workflow: [
      {
        title: "Adicionar o jogo",
        detail: "O link vira uma pasta com contas independentes.",
      },
      {
        title: "Montar a grade",
        detail: "As telas podem ter o mesmo tamanho ou destacar uma conta.",
      },
      {
        title: "Deixar rodando",
        detail: "Memória e estado de cada conta aparecem na lateral.",
      },
    ],
    implementation:
      "O aplicativo usa Electron, com uma visualização isolada por conta e sem acesso do jogo ao sistema. No Pokéidle, um limite de 15, 30 ou 60 quadros reduz só o desenho da tela. A lista de contas tem cópia de segurança, e as regras de sessão e recuperação têm testes automatizados.",
  },
  crossplay: {
    screen: {
      src: "/work/screens/crossplay.webp",
      card: "/work/crossplay-app.webp",
      caption: "Biblioteca com os jogos encontrados na instalação local.",
    },
    role: "Desenvolvimento do aplicativo",
    question: "Dá para abrir um jogo de Windows no Mac com um clique?",
    challenge:
      "Rodar um jogo de Windows no Mac costuma passar por ambientes, atalhos e pastas escondidas. Eu queria chegar na parte que interessa: ver a capa do jogo e clicar em Jogar.",
    decisions: [
      {
        title: "A biblioteca nasce dos arquivos locais",
        detail:
          "O aplicativo lê os registros que a própria Steam deixa no disco e usa as capas que já estão lá. Não pede senha, e downloads incompletos ficam de fora.",
      },
      {
        title: "Encerrar sem atingir o resto",
        detail:
          "Cada sessão é ligada ao seu próprio ambiente. Ao parar um jogo, o CrossPlay encerra aquele ambiente e só libera a interface depois de confirmar que ele fechou.",
      },
    ],
    workflow: [
      {
        title: "Encontrar os jogos",
        detail: "A biblioteca se atualiza a cada cinco segundos.",
      },
      {
        title: "Clicar em Jogar",
        detail: "O jogo abre pela Steam do ambiente Windows.",
      },
      {
        title: "Encerrar a sessão",
        detail: "Ao sair, dá para fechar tudo ou manter o jogo aberto.",
      },
    ],
    implementation:
      "A interface é nativa, em SwiftUI, e o núcleo é um pacote Swift separado, sem dependências externas. O CrossPlay controla um ambiente Wine instalado à parte e não inclui esse motor. A compatibilidade varia de jogo para jogo.",
  },
};
