"use client";

import Image from "next/image";
import { ScanLine } from "lucide-react";
import { useState } from "react";

type Detail = { label: string; position: string; description: string };
const details: Record<string, [Detail, Detail]> = {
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
  stockfy: [
    {
      label: "Indicadores do estoque",
      position: "82% 36%",
      description:
        "A apresentação do painel usa dados ilustrativos para mostrar giro em 30 dias, quantidade de itens críticos e valor do estoque.",
    },
    {
      label: "Alertas de reposição",
      position: "85% 72%",
      description:
        "Abaixo dos indicadores, o aviso de estoque mínimo põe em evidência as variações que precisam de atenção.",
    },
  ],
  "neccup-system": [
    {
      label: "Próxima partida",
      position: "18% 74%",
      description:
        "A página da edição destaca o próximo confronto com horário e times. O acesso à lista de jogos fica logo acima.",
    },
    {
      label: "Resumo da edição",
      position: "30% 97%",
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
  const active = options[index];
  return (
    <section id="interface" className="study-chapter study-tour">
      <h2 className="study-section-title">Por dentro da interface</h2>
      <div className="tour-toolbar">
        <ScanLine size={18} aria-hidden="true" />
        <div role="group" aria-label="Escolher detalhe da interface">
          {options.map((option, i) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <figure>
        <div className="tour-crop">
          <Image
            src={src}
            alt={`Detalhe da interface de ${title}: ${active.label}`}
            width={1280}
            height={slug === "neccup-system" ? 708 : 820}
            style={{ transformOrigin: active.position }}
            sizes="(max-width: 740px) 90vw, 58vw"
          />
        </div>
        <figcaption aria-live="polite">{active.description}</figcaption>
      </figure>
    </section>
  );
}
