export type FlowIcon =
  | "check"
  | "database"
  | "file"
  | "image"
  | "link"
  | "payment"
  | "person"
  | "print"
  | "refresh"
  | "scan"
  | "search";

type CaseStudy = {
  role: string;
  // card: cover for the archive when the screen would be cropped there.
  screen: { src: string; caption: string; card?: string };
  mobile?: string;
  // Shown under the opening screen, e.g. when it is not published yet.
  note?: string;
  // Screens walked through in "Por dentro da interface", one per scene.
  scenes: { src: string; title: string; text: string }[];
  more?: { src: string; caption: string }[];
  question: string;
  challenge: string;
  // One concrete situation, drawn by StudyMoment, and the other rules it left out.
  moment: {
    title: string;
    text: string;
    rules: { title: string; detail: string }[];
  };
  workflow: { title: string; detail: string }[];
  implementation: string;
  // sample: what travels through each stop, in one short example.
  flow: {
    title: string;
    steps: {
      icon: FlowIcon;
      title: string;
      detail: string;
      sample: string;
    }[];
  };
};

export const caseStudies: Readonly<Record<string, CaseStudy | undefined>> = {
  footly: {
    screen: {
      src: "/work/screens/footly.webp",
      caption: "Footly — arena de jogos e desafio Quem é o Jogador?",
    },
    mobile: "/work/mobile/footly.jpg",
    scenes: [
      {
        src: "/work/screens/footly-palpites.webp",
        title: "Cada palpite vira pista",
        text: "País, clube, liga, posição, idade, camisa e valor são comparados com o jogador secreto. A seta diz se o número certo é maior ou menor.",
      },
      {
        src: "/work/screens/footly-grade.webp",
        title: "Uma casa, dois critérios",
        text: "Na grade 3×3, o nome precisa atender à linha e à coluna. A casa escolhida mostra logo abaixo o cruzamento que falta resolver.",
      },
      {
        src: "/work/screens/footly-conexao.webp",
        title: "Quatro clubes, um craque",
        text: "A Conexão usa o histórico de clubes dos atletas. Vale quem passou por pelo menos dois; quem liga os quatro só aparece no final.",
      },
      {
        src: "/work/screens/footly-maior-menor.webp",
        title: "Maior ou menor, valendo a sequência",
        text: "Um atleta mostra o número, o outro esconde. Cada acerto puxa o próximo confronto, e a sequência só termina no primeiro erro.",
      },
    ],
    more: [
      {
        src: "/work/screens/footly-time.webp",
        caption:
          "Monte o time: sete vagas, uma regra diferente para cada escolha.",
      },
      {
        src: "/work/screens/footly-bingo.webp",
        caption: "Bingo: encaixar cada atleta sorteado em uma das nove casas.",
      },
      {
        src: "/work/screens/footly-foto.webp",
        caption: "A foto começa desfocada e clareia a cada palpite.",
      },
      {
        src: "/work/screens/footly-jogos.webp",
        caption: "Lista de minigames, com filtro por tipo de desafio.",
      },
      {
        src: "/work/screens/footly-carreira.webp",
        caption: "De quem é a carreira? Cada erro revela mais um clube.",
      },
      {
        src: "/work/screens/footly-ranking.webp",
        caption: "Ranking semanal, separado por jogo.",
      },
    ],
    role: "Desenvolvimento de produto",
    question: "Como criar um desafio de futebol novo todo dia?",
    challenge:
      "Todo dia a torcida precisa encontrar um desafio novo, difícil na medida e possível de resolver. Ele sai de uma base com 6.227 atletas e vira grade, bingo, carreira ou palpite. O sorteio funciona sozinho, e a disputa precisa ser justa mesmo rodando no aparelho de quem joga.",
    moment: {
      title: "Quem jogou nestes quatro clubes?",
      text: "Na Conexão, cada nome vale pelos clubes que liga. Dois já pontuam, um só gasta um erro, e sempre existe um craque que passou pelos quatro.",
      rules: [
        {
          title: "O servidor conhece a resposta",
          detail:
            "No Quem é o Jogador?, o navegador envia só o nome do atleta. Uma função no PostgreSQL confere a tentativa e devolve as pistas que já podem ser vistas. A resposta completa aparece no fim da partida.",
        },
        {
          title: "A cartela já nasce resolvida",
          detail:
            "A Grade e o Bingo só são aceitos depois que o gerador encontra uma solução com nove atletas diferentes. Simulei um ano inteiro de desafios, e todos tinham solução.",
        },
        {
          title: "Uma partida, vários aparelhos",
          detail:
            "Cada jogada fica guardada no aparelho até o servidor confirmar. Se dois aparelhos avançaram a mesma partida, o jogo mostra as duas versões e a pessoa escolhe qual continua.",
        },
        {
          title: "O palpite repetido conta uma vez",
          detail:
            "Se a internet cair e o jogador enviar o mesmo nome de novo, o servidor reconhece a tentativa e devolve o resultado que já estava gravado.",
        },
      ],
    },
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
      "React organiza os jogos em uma arena comum. O Supabase liga a sessão às partidas, e o PostgreSQL guarda tentativas, pontuação e progresso. Mais de 350 testes automatizados cobrem os jogos, o salvamento e os catálogos.",
    flow: {
      title: "Por onde o palpite passa",
      steps: [
        {
          icon: "search",
          title: "Navegador",
          detail: "Envia só o nome do atleta",
          sample: "“Neymar”",
        },
        {
          icon: "person",
          title: "Supabase",
          detail: "Sessão ligada à conta",
          sample: "conta + partida",
        },
        {
          icon: "database",
          title: "PostgreSQL",
          detail: "Função confere a tentativa",
          sample: "3 de 7 pistas",
        },
        {
          icon: "check",
          title: "Pistas",
          detail: "Só o que pode ser visto",
          sample: "País ✓  Liga ✓",
        },
      ],
    },
  },
  estoqueria: {
    screen: {
      src: "/work/screens/estoqueria.webp",
      card: "/work/estoqueria.webp",
      caption: "Tela de reposição com a loja de exemplo do próprio sistema.",
    },
    mobile: "/work/mobile/estoqueria.jpg",
    scenes: [
      {
        src: "/work/screens/estoqueria-variacoes.webp",
        title: "A camiseta aberta por cor e tamanho",
        text: "Cada cruzamento tem o próprio saldo. O que está baixo ou zerado muda de cor, e o ritmo de venda diz qual variação acaba primeiro.",
      },
      {
        src: "/work/screens/estoqueria-codigos.webp",
        title: "Nove códigos sem digitar nenhum",
        text: "Cor e tamanho geram todas as combinações. A etiqueta aparece ao lado, com cada pedaço do código explicado.",
      },
      {
        src: "/work/screens/estoqueria-registrar.webp",
        title: "O balcão só precisa bipar",
        text: "Leitor USB, câmera ou busca pelo nome chegam ao mesmo lugar. O saldo de antes e o de depois aparecem ao lado de cada item.",
      },
      {
        src: "/work/screens/estoqueria-movimentacoes.webp",
        title: "Todo número tem uma história",
        text: "O histórico mostra o que entrou ou saiu, quem lançou e quanto ficou de cada variação depois do lançamento.",
      },
      {
        src: "/work/screens/estoqueria-relatorios.webp",
        title: "O mês em uma página",
        text: "Entradas e saídas dividem o mesmo gráfico, com lucro bruto, margem, compras e perdas logo abaixo. Os valores são da loja de exemplo.",
      },
    ],
    more: [
      {
        src: "/work/screens/estoqueria-produtos.webp",
        caption: "Lista de produtos, com as variações em miniatura.",
      },
      {
        src: "/work/screens/estoqueria-importar.webp",
        caption:
          "A planilha da loja entra pelo arquivo ou direto da área de transferência.",
      },
      {
        src: "/work/screens/estoqueria-configuracoes.webp",
        caption: "Prefixo dos códigos e exportação dos dados da loja.",
      },
      {
        src: "/work/screens/estoqueria-painel.webp",
        caption: "Painel com a loja de exemplo do próprio sistema.",
      },
      {
        src: "/work/screens/estoqueria-etiquetas.webp",
        caption: "Etiquetas com código de barras, prontas para o rolo.",
      },
      {
        src: "/work/estoqueria.webp",
        caption: "Página de apresentação do produto.",
      },
    ],
    role: "Desenvolvimento de produto full stack",
    question: "Qual peça vai faltar antes de a entrega chegar?",
    challenge:
      "Três cores e três tamanhos transformam uma camiseta em nove estoques. O total parece bom até o cliente pedir a azul M. Quem cuida da loja precisa saber o que acaba primeiro, quanto pedir e para quem, sem contar prateleira nem manter uma planilha à parte.",
    moment: {
      title: "84 camisetas, e ainda assim vai faltar",
      text: "O total parece folgado. Aberto por cor e tamanho, ele conta outra história: a malharia leva 12 dias para entregar, e cinco variações não aguentam até lá.",
      rules: [
        {
          title: "O pedido já sai com a quantidade",
          detail:
            "A sugestão cobre 30 dias de venda mais o prazo do fornecedor. A loja ajusta o que quiser e manda a lista pronta pelo WhatsApp.",
        },
        {
          title: "O código se explica",
          detail:
            "CAMBAS-AZU-M é a camiseta básica, azul, tamanho M. O sistema monta o código a partir do nome e das opções do produto, e a loja que já tem os seus pode continuar com eles.",
        },
        {
          title: "A loja começa com o que já tem",
          detail:
            "A planilha entra pelo arquivo ou colada na tela. Antes de gravar, o sistema mostra o que está certo e o que precisa de correção.",
        },
        {
          title: "O saldo aguenta o balcão cheio",
          detail:
            "Se dois caixas venderem a última peça ao mesmo tempo, só uma venda passa. Um lote com item em falta não entra pela metade.",
        },
      ],
    },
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
      "A aplicação usa Next.js, Prisma e PostgreSQL, e o Stripe cuida das assinaturas. Políticas no próprio banco separam os dados de cada empresa. Os testes cobrem as regras de estoque, a API e a interface, inclusive vendas simultâneas e lotes cruzados.",
    flow: {
      title: "Por onde a movimentação passa",
      steps: [
        {
          icon: "scan",
          title: "Balcão",
          detail: "Leitor USB ou câmera do celular",
          sample: "CAMBAS-AZU-M",
        },
        {
          icon: "link",
          title: "Variação",
          detail: "Saldo próprio por cor e tamanho",
          sample: "Azul · M",
        },
        {
          icon: "database",
          title: "PostgreSQL",
          detail: "Saldo e histórico juntos",
          sample: "−1, ficaram 3",
        },
        {
          icon: "refresh",
          title: "Reposição",
          detail: "Sugestão de pedido por fornecedor",
          sample: "acaba em 5 dias",
        },
      ],
    },
  },
  "neccup-system": {
    screen: {
      src: "/work/screens/neccup-novo.webp",
      caption: "Prévia do novo visual da NECCUP, inspirado no cordel.",
    },
    mobile: "/work/mobile/neccup-novo.jpg",
    note: "As telas mostram a prévia do novo visual, que ainda não está publicada.",
    scenes: [
      {
        src: "/work/screens/neccup-temporada.webp",
        title: "A temporada abre no maior jogo",
        text: "O confronto toma a tela com as cores dos dois times. Placar, data e acesso à súmula ficam no mesmo lugar.",
      },
      {
        src: "/work/screens/neccup-sumula.webp",
        title: "A súmula conta o jogo",
        text: "Gols e faltas aparecem na ordem em que aconteceram, separados por tempo, ao lado do craque da partida.",
      },
      {
        src: "/work/screens/neccup-mata-mata.webp",
        title: "O caminho até a taça",
        text: "As chaves partem dos dois lados e se encontram na final. A linha dourada acompanha o percurso do campeão.",
      },
      {
        src: "/work/screens/neccup-artilheiros.webp",
        title: "O ranking vira pódio",
        text: "Cada artilheiro ganha uma figurinha com a camisa do time. A lista pode ser vista por temporada, Liga ou Copa Cangaço.",
      },
    ],
    more: [
      {
        src: "/work/screens/neccup-tabela.webp",
        caption: "Classificação, com cartões e os últimos cinco resultados.",
      },
      {
        src: "/work/screens/neccup-bandeiras.webp",
        caption: "Os 18 times da edição em bandeirinhas.",
      },
      {
        src: "/work/screens/neccup-historia.webp",
        caption: "A história do campeonato contada em cordel.",
      },
    ],
    role: "Desenvolvimento full stack",
    question: "O jogo acabou. O que mudou no campeonato?",
    challenge:
      "São 18 times e quatro disputas na mesma temporada: Liga, Copa Cangaço, mata-mata e Supercopa Lampião. Cada súmula mexe na tabela, na artilharia, nos cartões e em quem avança. Fazer essa conta à mão, toda rodada, é pedir para errar. E quem joga quer ver tudo certo logo depois do apito.",
    moment: {
      title: "Uma súmula mexe no campeonato inteiro",
      text: "Última rodada da Liga, em um exemplo. A organização fecha a partida, e o site refaz a conta de tudo o que depende dela.",
      rules: [
        {
          title: "O calendário mudou, a conta é refeita",
          detail:
            "O sistema compara o que os cartões mandam com o que está gravado e corrige só a diferença. O que a organização decidiu à mão continua valendo.",
        },
        {
          title: "O chaveamento segue o regulamento",
          detail:
            "Os seis primeiros da Liga avançam direto, e o playoff com a Copa Cangaço completa as duas vagas. Se o campeão for o mesmo nas duas, o vice da Copa disputa a Supercopa.",
        },
        {
          title: "O cartão não se perde na virada de fase",
          detail:
            "O terceiro amarelo na última rodada da Liga suspende o jogador na estreia do mata-mata. O amarelo da Copa Cangaço fica em outra conta.",
        },
      ],
    },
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
      "O painel e o site público compartilham o modelo de edições, partidas e atletas no Firestore, e o Firebase Auth controla o acesso da organização. Scripts montam uma temporada de teste e jogam as fases do início ao fim para conferir as regras.",
    flow: {
      title: "Por onde o lance passa",
      steps: [
        {
          icon: "person",
          title: "Painel",
          detail: "Organização registra o lance",
          sample: "terceiro amarelo",
        },
        {
          icon: "database",
          title: "Firestore",
          detail: "Edições, partidas e atletas",
          sample: "atleta + partida",
        },
        {
          icon: "file",
          title: "Regulamento",
          detail: "Cartões e suspensões",
          sample: "suspensão",
        },
        {
          icon: "check",
          title: "Site público",
          detail: "Placar e classificação",
          sample: "tabela atualizada",
        },
      ],
    },
  },
  "fast-photo": {
    screen: {
      src: "/work/screens/fastphoto.webp",
      caption: "Entrada do totem por código ou QR Code.",
    },
    mobile: "/work/mobile/fastphoto.jpg",
    scenes: [
      {
        src: "/work/screens/fastphoto-formatos.webp",
        title: "Primeiro o papel, depois a foto",
        text: "O cliente começa pelo formato. A proporção e a quantidade mínima de fotos já aparecem no botão. Totem e formatos de exemplo.",
      },
      {
        src: "/work/screens/fastphoto-editor.webp",
        title: "A foto se ajusta ali mesmo",
        text: "Girar, escrever, aplicar moldura, figurinha ou preto e branco: as ferramentas ficam ao alcance do dedo, embaixo da imagem.",
      },
      {
        src: "/work/screens/fastphoto-pagamento.webp",
        title: "Conferir antes de pagar",
        text: "O pedido reúne as fotos, o cupom e o total. Dali o cliente ainda pode voltar e editar. Valores de exemplo.",
      },
      {
        src: "/work/screens/fastphoto-fila.webp",
        title: "A fila mostra até onde o papel chegou",
        text: "Cada trabalho registra as entregas ao agente e as tentativas de impressão. O operador vê onde um pedido parou. Totens de exemplo.",
      },
      {
        src: "/work/screens/fastphoto-pedidos.webp",
        title: "O caixa de todos os totens",
        text: "Receita, ticket médio e forma de pagamento por período, com exportação para o Excel. Valores de exemplo.",
      },
    ],
    role: "Desenvolvimento e integração",
    question: "Como vender e imprimir fotos sem um atendente?",
    challenge:
      "O cliente chega sozinho à cabine e precisa sair com a foto na mão. Ele escolhe o papel, edita a imagem e paga na mesma tela. Por trás, o pedido passa pelo Mercado Pago, pelo servidor e por uma impressora ligada a outro computador, sem ninguém ali para resolver um engano.",
    moment: {
      title: "A mesma foto cabe em quatro papéis",
      text: "O formato vem primeiro. A partir dele, o totem já sabe a proporção, quantas fotos pedir e como montar a folha para a impressora. Formatos de exemplo.",
      rules: [
        {
          title: "O aviso não vale como prova",
          detail:
            "A assinatura da notificação é conferida e o servidor consulta o pagamento direto no Mercado Pago. Pedido, valor e forma de pagamento precisam bater antes de liberar a impressão.",
        },
        {
          title: "O agente lembra onde parou",
          detail:
            "Cada etapa fica em um registro no próprio computador. Ao voltar, o agente informa o que terminou e separa para revisão o que foi interrompido. O mesmo pedido, recebido de novo, não é impresso duas vezes.",
        },
        {
          title: "A cobrança pertence à cabine",
          detail:
            "O totem identifica a cabine e o formato escolhido. O pagamento pode seguir por QR Code Pix ou pela maquininha Point daquela cabine.",
        },
        {
          title: "Na dúvida, não imprime duas vezes",
          detail:
            "Se a impressora aceita a foto e para de responder, o pedido fica marcado como incerto. O operador confere antes de gastar outro papel.",
        },
      ],
    },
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
      "A aplicação em Next.js cuida do totem e do painel, com Prisma e PostgreSQL registrando pedidos e cada evento da fila. O Socket.IO liga o servidor ao agente em Node.js que roda no computador da cabine e conversa com a impressora.",
    flow: {
      title: "Por onde o pedido passa",
      steps: [
        {
          icon: "image",
          title: "Totem",
          detail: "Formato e foto escolhidos",
          sample: "10x15 Clássica",
        },
        {
          icon: "payment",
          title: "Mercado Pago",
          detail: "Pix ou maquininha Point",
          sample: "aprovado",
        },
        {
          icon: "link",
          title: "Socket.IO",
          detail: "Servidor chama o agente",
          sample: "imprimir pedido",
        },
        {
          icon: "print",
          title: "Impressora",
          detail: "Status volta ao painel",
          sample: "impresso ✓",
        },
      ],
    },
    more: [
      {
        src: "/work/screens/fastphoto-painel.webp",
        caption: "Painel com totens, pedidos e atalhos. Dados de exemplo.",
      },
      {
        src: "/work/screens/fastphoto-forma.webp",
        caption: "Escolha entre cartão e Pix na tela do totem.",
      },
    ],
  },
  "claraboia-arquitetura": {
    screen: {
      src: "/work/screens/claraboia.webp",
      caption: "Página inicial do escritório Claraboia Arquitetura.",
    },
    mobile: "/work/mobile/claraboia.jpg",
    scenes: [
      {
        src: "/work/screens/claraboia-obra.webp",
        title: "A obra abre em tela cheia",
        text: "A imagem principal vem primeiro. O texto de apresentação e a ficha começam logo abaixo dela.",
      },
      {
        src: "/work/screens/claraboia-ficha.webp",
        title: "A ficha acompanha a leitura",
        text: "Etapa, ferramentas, áreas e arquitetas responsáveis ficam ao lado enquanto as fotos passam.",
      },
      {
        src: "/work/screens/claraboia-ambientes.webp",
        title: "Cada ambiente em sua seção",
        text: "Fachadas, áreas internas e plantas têm galerias próprias, com título e texto escritos pelo escritório.",
      },
      {
        src: "/work/screens/claraboia-editor.webp",
        title: "Por trás da obra, um editor de seções",
        text: "Nome, texto e imagens entram juntos. Dá para abrir quantas seções o projeto pedir. Conteúdo de exemplo.",
      },
      {
        src: "/work/screens/claraboia-autoria.webp",
        title: "Autoria marcada em um clique",
        text: "As arquitetas cadastradas aparecem na própria ficha, ao lado do ano, do local e do mapa. Nomes de exemplo.",
      },
    ],
    role: "Desenvolvimento do site e do painel",
    question: "Como dar liberdade ao escritório sem desmontar o site?",
    challenge:
      "Um hotel pede fachadas, jardins, plantas e três autoras. Um café pede quatro fotos e um parágrafo. Se o site obrigar os dois a caber no mesmo formulário, um fica vazio e o outro, espremido. E o escritório precisava publicar tudo sozinho, sem depender de quem programou.",
    moment: {
      title: "Um hotel e um café no mesmo site",
      text: "O escritório decide quais blocos existem em cada obra. O café não carrega os espaços vazios do hotel.",
      rules: [
        {
          title: "Os campos também são do escritório",
          detail:
            "Etapa, área, ferramentas ou número de pavimentos: cada projeto define o nome e o valor dos próprios detalhes. O que não foi preenchido não aparece.",
        },
        {
          title: "Créditos ligados às arquitetas",
          detail:
            "O editor vincula quantas profissionais forem necessárias. A página da obra lê esses vínculos e mostra os créditos de cada uma.",
        },
      ],
    },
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
      "O Next.js reúne a edição privada e as páginas públicas. No Supabase, uma tabela de vínculos liga arquitetas e projetos, e o conteúdo livre de cada obra é guardado à parte, sem exigir mudança no banco quando surge um campo novo.",
    flow: {
      title: "Por onde a obra passa",
      steps: [
        {
          icon: "image",
          title: "Painel",
          detail: "Equipe monta as seções",
          sample: "“Fachadas”",
        },
        {
          icon: "person",
          title: "Autoria",
          detail: "Perfis vinculados ao projeto",
          sample: "obra + arquitetas",
        },
        {
          icon: "database",
          title: "Supabase",
          detail: "Guarda o projeto e os vínculos",
          sample: "projeto salvo",
        },
        {
          icon: "check",
          title: "Site",
          detail: "Página própria e destaque na capa",
          sample: "obra publicada",
        },
      ],
    },
    more: [
      {
        src: "/work/screens/claraboia-painel.webp",
        caption:
          "Painel com projetos recentes e mensagens do site. Dados de exemplo.",
      },
    ],
  },
  exoplorer: {
    screen: {
      src: "/work/screens/exoplorer.webp",
      caption: "Entrada da plataforma de exoplanetas da equipe MoonMonkeys.",
    },
    scenes: [
      {
        src: "/work/screens/exoplorer-catalogo.webp",
        title: "O catálogo em forma de planeta",
        text: "A busca por “Kepler” encontra 421 registros. Massa, raio e temperatura refinam a lista, e cada resultado ganha uma esfera em 3D.",
      },
      {
        src: "/work/screens/exoplorer-universo.webp",
        title: "O catálogo também é um mapa",
        text: "O Sol e a Terra servem de referência no meio dos planetas. Arrastar gira a cena, e um clique abre os dados de cada mundo.",
      },
      {
        src: "/work/screens/exoplorer-previsao.webp",
        title: "Das medidas à previsão",
        text: "A pessoa informa período orbital, duração e profundidade do trânsito e escolhe se quer usar os dados da plataforma, os próprios ou os dois.",
      },
      {
        src: "/work/screens/exoplorer-treino.webp",
        title: "Um modelo com os seus dados",
        text: "Os planetas podem ser digitados um a um ou importados de um arquivo CSV antes do treinamento.",
      },
      {
        src: "/work/screens/exoplorer-aprender.webp",
        title: "Uma porta para quem está chegando",
        text: "A área de aprendizado explica o que são exoplanetas e como as missões encontram esses mundos.",
      },
    ],
    role: "Desenvolvimento com a equipe MoonMonkeys",
    question: "Como mostrar um mundo que ninguém nunca viu de perto?",
    challenge:
      "De um exoplaneta costumam restar números: massa, raio, temperatura, período orbital. Para um pesquisador, é um começo. Para um estudante, é uma tabela que fecha a porta. No NASA Space Apps, a equipe MoonMonkeys precisava colocar os dois na mesma plataforma, com catálogo, previsão e 3D.",
    moment: {
      title: "0,8 ou 12,8: qual a diferença?",
      text: "Na tabela, os dois números ocupam o mesmo espaço. Desenhados na mesma escala, um é menor que a Terra e o outro toma a tela.",
      rules: [
        {
          title: "Dois modos de leitura",
          detail:
            "Quem entra escolhe a apresentação educativa ou a técnica. A escolha fica guardada no navegador e muda a linguagem de telas como a do catálogo.",
        },
        {
          title: "O modelo aceita os dois lados",
          detail:
            "O treino recebe planetas digitados ou um arquivo CSV. Na previsão, a pessoa escolhe entre os dados da plataforma, os próprios ou os dois juntos.",
        },
      ],
    },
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
      "Trabalhei como desenvolvedor na equipe MoonMonkeys. O catálogo e os filtros usam React e Next.js, e o Three.js, com React Three Fiber, desenha os planetas. O treino e a previsão conversam com a API de modelos da equipe.",
    flow: {
      title: "Por onde a busca passa",
      steps: [
        {
          icon: "search",
          title: "Busca",
          detail: "Nome digitado no catálogo",
          sample: "“Kepler”",
        },
        {
          icon: "file",
          title: "Filtros",
          detail: "Massa, raio e temperatura",
          sample: "421 registros",
        },
        {
          icon: "image",
          title: "Three.js",
          detail: "O registro vira uma esfera",
          sample: "medidas em 3D",
        },
        {
          icon: "check",
          title: "Catálogo",
          detail: "Planeta pronto para explorar",
          sample: "Kepler-92 b",
        },
      ],
    },
    more: [
      {
        src: "/work/screens/exoplorer-planetas.webp",
        caption:
          "Cada registro com massa, raio e temperatura ao lado da esfera.",
      },
      {
        src: "/work/screens/exoplorer-medidas.webp",
        caption: "O que significa cada medida e quem a coletou.",
      },
    ],
  },
  "rafaela-arquiteta": {
    screen: {
      src: "/work/screens/rafaela.webp",
      caption: "Projeto D.M., em Aracaju. Arquitetura de Rafaela Andrade.",
    },
    mobile: "/work/mobile/rafaela.jpg",
    scenes: [
      {
        src: "/work/screens/rafaela-projetos.webp",
        title: "O acervo se deixa filtrar",
        text: "Categoria, local e ano ajudam a chegar a uma obra sem precisar passar por todas as outras.",
      },
      {
        src: "/work/screens/rafaela-zuna.webp",
        title: "A fotografia abre a conversa",
        text: "Nome, categoria e cidade ficam sobre a imagem. A ficha e o conceito só entram depois da primeira vista.",
      },
      {
        src: "/work/screens/rafaela-sobre.webp",
        title: "Texto com o mesmo cuidado",
        text: "A apresentação do estúdio usa letras grandes e bastante espaço, no mesmo ritmo das páginas de projeto.",
      },
      {
        src: "/work/screens/rafaela-galeria.webp",
        title: "Uma foto grande e as próximas à vista",
        text: "As miniaturas mostram o que ainda vem. A foto escolhida ocupa o espaço principal sem tirar o visitante da obra.",
      },
    ],
    more: [
      {
        src: "/work/screens/rafaela-selecionados.webp",
        caption: "Projetos selecionados na página inicial.",
      },
      {
        src: "/work/screens/rafaela-obra.webp",
        caption: "Página de um projeto, com ficha e conceito.",
      },
    ],
    role: "Desenvolvimento do portfólio",
    question: "Como fazer o site sumir e a obra aparecer?",
    challenge:
      "Interiores se entendem em duas distâncias: a vista ampla, que mostra como os ambientes conversam, e o detalhe, que revela o encontro de dois materiais. Em uma grade única, uma das duas sempre perde. O portfólio de Rafaela Andrade precisava dar espaço às fotos sem deixar todas as obras iguais.",
    moment: {
      title: "As mesmas fotos, três ritmos",
      text: "A ordem e o tamanho das imagens mudam o que se percebe primeiro. Por isso cada obra escolhe a própria composição.",
      rules: [
        {
          title: "A imagem também tem espaço próprio",
          detail:
            "Um clique amplia a foto e tira o resto do caminho. Categoria, conceito e informações do projeto continuam na página para quem quer ler.",
        },
        {
          title: "O filtro encurta o caminho",
          detail:
            "Categoria, local e ano reduzem a lista. Cada obra tem o próprio endereço, então a arquiteta pode mandar direto a que interessa ao cliente.",
        },
      ],
    },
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
      "Cada obra tem a própria rota em Next.js. Os dados do projeto são validados antes de chegar à página, e os componentes em TypeScript recebem as imagens e o tipo de galeria, o que deixa o enquadramento variar de uma obra para outra.",
    flow: {
      title: "Por onde a visita passa",
      steps: [
        {
          icon: "search",
          title: "Acervo",
          detail: "Categoria, local e ano",
          sample: "“Residencial”",
        },
        {
          icon: "link",
          title: "Endereço",
          detail: "Uma página por obra",
          sample: "quarto-zuna",
        },
        {
          icon: "image",
          title: "Galeria",
          detail: "Dupla, mosaico ou editorial",
          sample: "fotos em sequência",
        },
        {
          icon: "check",
          title: "Detalhe",
          detail: "A foto escolhida se amplia",
          sample: "imagem ampliada",
        },
      ],
    },
  },
  sporthub: {
    screen: {
      src: "/work/screens/sporthub.webp",
      caption: "Login dos jogadores e acesso para estabelecimentos.",
    },
    scenes: [
      {
        src: "/work/screens/sporthub-quadras.webp",
        title: "Procurar pelo esporte",
        text: "Os filtros separam futebol, vôlei, basquete e beach tennis. Cada quadra mostra foto, nota e o botão de reserva.",
      },
      {
        src: "/work/screens/sporthub-reserva.webp",
        title: "Só dá para tocar no que está livre",
        text: "Ao escolher a data, os horários ocupados ficam em cinza. O jogador ainda pode ligar a reserva a um grupo.",
      },
      {
        src: "/work/screens/sporthub-perfil.webp",
        title: "Reservas e grupos no perfil",
        text: "O jogador encontra as quadras que reservou e os grupos de que participa em uma só página.",
      },
      {
        src: "/work/screens/sporthub-estabelecimento.webp",
        title: "O outro lado do balcão",
        text: "O estabelecimento cadastra quadras, edita as informações e abre horários. Telas com dados de exemplo.",
      },
    ],
    more: [
      {
        src: "/work/screens/sporthub-cadastro.webp",
        caption: "Cadastro do jogador, com atalho para estabelecimentos.",
      },
      {
        src: "/work/screens/sporthub-inicio.webp",
        caption: "Página inicial para quem já entrou.",
      },
    ],
    role: "Front-end em equipe",
    question: "A quadra está livre quando o grupo pode jogar?",
    challenge:
      "Marcar uma partida costuma começar com alguém ligando para a quadra e terminar com o grupo inteiro esperando resposta. De um lado, os horários do estabelecimento; do outro, a agenda de quem vai jogar. A interface precisava juntar os dois e nunca oferecer um horário que já tem dono.",
    moment: {
      title: "Sábado, 9h já tem dono",
      text: "O jogador escolhe o dia e vê a agenda da quadra como ela está. O horário ocupado aparece, mas não aceita toque.",
      rules: [
        {
          title: "Dois públicos, duas entradas",
          detail:
            "O estabelecimento tem login e cadastro próprios, publica quadras e abre horários. O jogador cai direto na busca, nas reservas e nos grupos dele.",
        },
        {
          title: "A reserva pode levar o time junto",
          detail:
            "Ao confirmar o horário, o jogador liga a reserva a um dos grupos de que participa. Os dois ficam reunidos no perfil.",
        },
      ],
    },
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
      "Minha atuação foi no front-end com Next.js e React. A interface em TypeScript consulta a API da equipe para obter quadras, horários e reservas. Login, perfil e telas de estabelecimento dão acesso às ações de cada tipo de conta.",
    flow: {
      title: "Por onde a reserva passa",
      steps: [
        {
          icon: "person",
          title: "Jogador",
          detail: "Escolhe a quadra e a data",
          sample: "sábado",
        },
        {
          icon: "file",
          title: "Horários",
          detail: "Agenda da quadra naquele dia",
          sample: "8h às 22h",
        },
        {
          icon: "check",
          title: "Reservas",
          detail: "Períodos ocupados saem da escolha",
          sample: "9h ocupado",
        },
        {
          icon: "link",
          title: "API",
          detail: "Recebe o pedido de reserva",
          sample: "10h + grupo",
        },
      ],
    },
  },
  idlenav: {
    screen: {
      src: "/work/screens/idlenav.webp",
      card: "/work/idlenav-app.webp",
      caption: "Quatro sessões independentes do mesmo jogo em uma janela.",
    },
    scenes: [
      {
        src: "/work/screens/idlenav.webp",
        title: "Quatro contas, quatro sessões",
        text: "Todas as telas ficam visíveis e independentes. A lateral mostra o estado, o som e a memória usada por cada conta.",
      },
      {
        src: "/work/screens/idlenav-destaque.webp",
        title: "Uma conta em primeiro plano",
        text: "Os ícones do topo mudam a grade. Uma tela cresce e as outras continuam rodando ao lado, sem recarregar.",
      },
      {
        src: "/work/screens/idlenav-recuperacao.webp",
        title: "Uma conta caiu, as outras nem perceberam",
        text: "O painel que perdeu a conexão diz o que houve e quando tenta de novo. A lateral destaca a conta que passou de 1 GB de memória. Telas de demonstração.",
      },
    ],
    role: "Desenvolvimento do aplicativo",
    question: "Como manter quatro contas vivas sem ficar olhando para elas?",
    challenge:
      "Em um navegador comum, as abas do mesmo site dividem o login. A saída é abrir vários navegadores e torcer: uma tela trava, outra perde a conexão, e só dá para descobrir horas depois. Juntar tudo em uma janela resolve metade. A outra metade é o aplicativo cuidar das quedas sem piorar o problema.",
    moment: {
      title: "Uma conta caiu. Ninguém precisou ver",
      text: "A Conta 2 perde a conexão, e a primeira tentativa não resolve. As outras três continuam jogando.",
      rules: [
        {
          title: "Cada conta tem a própria sessão",
          detail:
            "Cookies e armazenamento ficam separados por conta. Ocultar uma tela não recarrega a página, e fechar uma conta guarda o perfil para reabrir depois.",
        },
        {
          title: "Menos desenho, o mesmo jogo",
          detail:
            "No Pokéidle, o limite de quadros corta só o desenho da tela. O ciclo do jogo e a conexão seguem no ritmo normal em todas as contas.",
        },
        {
          title: "A lista tem uma cópia de segurança",
          detail:
            "O aplicativo volta para a última versão boa e guarda o arquivo com defeito à parte, em vez de abrir com uma lista vazia por cima.",
        },
      ],
    },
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
    flow: {
      title: "Por onde uma conta passa",
      steps: [
        {
          icon: "link",
          title: "Link",
          detail: "O jogo vira uma pasta",
          sample: "Pokéidle",
        },
        {
          icon: "person",
          title: "Sessão",
          detail: "Cookies separados por conta",
          sample: "Conta 1, Conta 2",
        },
        {
          icon: "image",
          title: "Grade",
          detail: "Telas iguais ou em destaque",
          sample: "4 telas",
        },
        {
          icon: "refresh",
          title: "Recuperação",
          detail: "Três tentativas e para",
          sample: "2, 4 e 8 min",
        },
      ],
    },
    more: [
      {
        src: "/work/screens/idlenav-reabrir.webp",
        caption: "Contas fechadas voltam com o mesmo login.",
      },
      {
        src: "/work/screens/idlenav-adicionar.webp",
        caption: "Um link basta para criar um jogo novo.",
      },
    ],
  },
  crossplay: {
    screen: {
      src: "/work/screens/crossplay.webp",
      card: "/work/crossplay-app.webp",
      caption: "Biblioteca com os jogos encontrados na instalação local.",
    },
    scenes: [
      {
        src: "/work/screens/crossplay.webp",
        title: "Os jogos aparecem sozinhos",
        text: "As capas vêm dos arquivos que a Steam já guardou no computador. O botão Jogar fica logo abaixo de cada uma.",
      },
      {
        src: "/work/screens/crossplay-detalhe.webp",
        title: "Um clique até o jogo",
        text: "Ao selecionar uma capa, o painel lateral mostra de onde o jogo vem e deixa a ação principal em evidência.",
      },
    ],
    role: "Desenvolvimento do aplicativo",
    question: "Dá para abrir um jogo de Windows no Mac com um clique?",
    challenge:
      "Entre o Mac e o jogo existe um Windows simulado, com pastas escondidas, atalhos próprios e uma Steam inteira lá dentro. O CrossPlay precisava encontrar os jogos nesse labirinto, abrir o certo e, principalmente, saber encerrar tudo sem deixar processo solto nem derrubar o que não é dele.",
    moment: {
      title: "O jogador só vê o botão Jogar",
      text: "Outer Wilds, aqui, é a versão de Windows. Para ela abrir no Mac, uma coisa roda dentro da outra, e o CrossPlay cuida do caminho de ida e de volta.",
      rules: [
        {
          title: "A biblioteca nasce dos arquivos locais",
          detail:
            "O aplicativo lê os registros que a própria Steam deixa no disco, inclusive em outras unidades, e usa as capas que já estão lá. Não pede senha.",
        },
        {
          title: "Encerrar sem atingir o resto",
          detail:
            "Cada sessão é ligada ao seu próprio ambiente. Ao parar um jogo, o CrossPlay encerra aquele ambiente e só libera a interface depois de confirmar que ele fechou.",
        },
        {
          title: "Só entra o que dá para abrir",
          detail:
            "Download pela metade fica fora da biblioteca. Um registro que aponta para fora da pasta da Steam também é recusado.",
        },
      ],
    },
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
      "A interface é nativa, em SwiftUI, e o núcleo é um pacote Swift separado, sem dependências externas e com testes automatizados. O CrossPlay controla um ambiente Wine instalado à parte e não inclui esse motor. A compatibilidade varia de jogo para jogo.",
    flow: {
      title: "Por onde o clique passa",
      steps: [
        {
          icon: "file",
          title: "Disco",
          detail: "Registros deixados pela Steam",
          sample: "jogos instalados",
        },
        {
          icon: "image",
          title: "Biblioteca",
          detail: "Capas que já estão no Mac",
          sample: "Outer Wilds",
        },
        {
          icon: "link",
          title: "Wine",
          detail: "A Steam do Windows abre o jogo",
          sample: "Jogar",
        },
        {
          icon: "check",
          title: "Sessão",
          detail: "Só aquele ambiente é encerrado",
          sample: "fechado ✓",
        },
      ],
    },
    more: [
      {
        src: "/work/screens/crossplay-ajustes.webp",
        caption: "Ajustes com o diagnóstico do ambiente.",
      },
      {
        src: "/work/screens/crossplay-adicionar.webp",
        caption: "Jogos de fora da Steam entram pelo executável ou instalador.",
      },
    ],
  },
};
