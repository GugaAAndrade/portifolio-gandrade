"use client";

import Image from "next/image";
import { ScanLine } from "lucide-react";
import { useState } from "react";

type Detail = { label: string; position: string; description: string };
const details: Record<string, [Detail, Detail]> = {
  idlenav: [
    {
      label: "Contas do jogo",
      position: "8% 19%",
      description:
        "A lateral mostra o estado, o som e a memória usada por cada conta. Um clique oculta ou devolve a tela à grade.",
    },
    {
      label: "Formato da grade",
      position: "87% 3%",
      description:
        "Os três ícones alternam entre telas iguais, destaque à esquerda e destaque em cima.",
    },
  ],
  crossplay: [
    {
      label: "Jogos encontrados",
      position: "35% 35%",
      description:
        "As capas vêm dos arquivos que a Steam já guardou no computador. O botão Jogar fica logo abaixo de cada uma.",
    },
    {
      label: "Acesso à Steam",
      position: "18% 14%",
      description:
        "A lateral abre a Steam do ambiente Windows para instalar outros jogos, que depois aparecem na biblioteca.",
    },
  ],
  footly: [
    {
      label: "Entrada na partida",
      position: "15% 94%",
      description:
        "O botão “Jogar agora” abre o desafio de descobrir um jogador em até doze palpites.",
    },
    {
      label: "Regras do dia",
      position: "93% 77%",
      description:
        "Ao lado do campo, o jogador encontra o limite de tentativas e a informação de que o adversário secreto é o mesmo para toda a torcida.",
    },
  ],
  estoqueria: [
    {
      label: "Dias até acabar",
      position: "57% 39%",
      description:
        "A barra compara o estoque com o ritmo de venda. A marca preta mostra o dia em que a entrega chega se o pedido sair hoje.",
    },
    {
      label: "Código que se lê",
      position: "44% 40%",
      description:
        "Produto, cor e tamanho formam o código de cada variação. Cada parte tem uma cor, então dá para entender sem consultar uma tabela.",
    },
  ],
  "neccup-system": [
    {
      label: "Próxima partida",
      position: "18% 64%",
      description:
        "A página da edição destaca o próximo confronto com horário e times. O acesso à lista de jogos fica logo acima.",
    },
    {
      label: "Resumo da edição",
      position: "30% 84%",
      description:
        "Rodada, times, atletas e gols ficam na mesma faixa para que a torcida acompanhe o campeonato em contexto.",
    },
  ],
  "fast-photo": [
    {
      label: "Código da cabine",
      position: "50% 53%",
      description:
        "O cliente informa o código exibido no totem para associar o pedido à cabine correta.",
    },
    {
      label: "Entrada por câmera",
      position: "50% 88%",
      description:
        "O segundo caminho abre a leitura do QR Code da cabine e dispensa a digitação do identificador.",
    },
  ],
  "claraboia-arquitetura": [
    {
      label: "Luz e arquitetura",
      position: "42% 44%",
      description:
        "Uma claraboia fotografada de baixo ocupa a abertura. A luz natural dá contexto ao nome e ao trabalho do escritório.",
    },
    {
      label: "Serviços do escritório",
      position: "98% 73%",
      description:
        "Direção criativa, planejamento técnico e acompanhamento aparecem sobre a fotografia, cada um com sua própria descrição.",
    },
  ],
  "rafaela-arquiteta": [
    {
      label: "Projeto em cena",
      position: "38% 95%",
      description:
        "A imagem de interiores identifica o projeto e sua localização. As setas permitem percorrer o acervo da abertura.",
    },
    {
      label: "Do acervo ao contato",
      position: "83% 86%",
      description:
        "Depois da apresentação da arquiteta, o visitante pode abrir o portfólio ou iniciar uma conversa com o escritório.",
    },
  ],
  exoplorer: [
    {
      label: "Mundos para explorar",
      position: "38% 68%",
      description:
        "A plataforma apresenta dois pontos de partida para os visitantes: explorar os dados e experimentar a ferramenta de previsão.",
    },
    {
      label: "Navegação científica",
      position: "88% 3%",
      description:
        "O menu reúne catálogo, universo em 3D e conteúdo de aprendizagem no mesmo ambiente de exploração.",
    },
  ],
  sporthub: [
    {
      label: "Acesso do jogador",
      position: "18% 48%",
      description:
        "O jogador entra com e-mail e senha. Quem ainda não tem conta encontra o acesso ao cadastro logo abaixo.",
    },
    {
      label: "Acesso do estabelecimento",
      position: "24% 77%",
      description:
        "A tela distingue o acesso da pessoa que joga do acesso do estabelecimento que administra os horários.",
    },
  ],
};

export function InterfaceTour({
  slug,
  src,
  title,
}: {
  slug: string;
  src: string;
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const options = details[slug];
  if (!options) return null;
  const point = (position: string) => {
    const [x, y] = position.split(" ");
    return { "--x": x, "--y": y } as React.CSSProperties;
  };
  return (
    <section id="interface" className="study-chapter study-tour">
      <h2 className="study-section-title">Por dentro da interface</h2>
      <p className="tour-hint">
        <ScanLine size={15} aria-hidden="true" /> Toque nos pontos ou nos
        cartões para ver cada detalhe da tela.
      </p>
      <figure className="tour-frame">
        <div className="tour-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <strong>{title}</strong>
        </div>
        <div className="tour-screen">
          <Image
            src={src}
            alt={`Tela de ${title}`}
            width={1280}
            height={820}
            sizes="(max-width: 740px) 92vw, 60vw"
          />
          <span
            className="tour-spot"
            style={point(options[index].position)}
            aria-hidden="true"
          />
          {options.map((option, i) => (
            <button
              key={option.label}
              type="button"
              className="tour-pin"
              style={point(option.position)}
              data-on={i === index ? "" : undefined}
              aria-label={`Ver detalhe: ${option.label}`}
              onClick={() => setIndex(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </figure>
      <ol className="tour-notes">
        {options.map((option, i) => (
          <li key={option.label}>
            <button
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              onMouseEnter={() => setIndex(i)}
            >
              <span className="tour-num">{String(i + 1).padStart(2, "0")}</span>
              <strong>{option.label}</strong>
              <span>{option.description}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
