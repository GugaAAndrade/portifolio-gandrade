import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

/**
 * Uma situação concreta de cada projeto, desenhada do jeito que o assunto pede.
 * Os valores são de exemplo; as regras são as que estão no código do projeto.
 */

function Footly() {
  const clubs = ["Man. City", "Inter", "Benfica", "Al-Hilal"];
  const guesses = [
    ["Bernardo Silva", [1, 0, 1, 0]],
    ["Neymar", [0, 0, 0, 1]],
    ["João Cancelo", [1, 1, 1, 1]],
  ] as const;
  return (
    <table className="moment-clubs">
      <thead>
        <tr>
          <th scope="col">Palpite</th>
          {clubs.map((club) => (
            <th key={club} scope="col">
              {club}
            </th>
          ))}
          <th scope="col">Vale</th>
        </tr>
      </thead>
      <tbody>
        {guesses.map(([name, hits]) => {
          const total = hits.filter(Boolean).length;
          return (
            <tr
              key={name}
              data-tone={total === 4 ? "good" : total < 2 ? "bad" : undefined}
            >
              <th scope="row">{name}</th>
              {hits.map((hit, i) => (
                <td key={clubs[i]}>
                  <span
                    data-hit={hit ? "" : undefined}
                    role="img"
                    aria-label={hit ? "Jogou" : "Não jogou"}
                  >
                    {hit ? <Check strokeWidth={3} /> : null}
                  </span>
                </td>
              ))}
              <td>{total < 2 ? "1 erro" : `${total} pts`}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function Estoqueria() {
  const delivery = 12;
  const scale = 20;
  const at = (days: number) => `${(days / scale) * 100}%`;
  const variants = [
    ["Branco G", 0, 0],
    ["Azul M", 3, 5],
    ["Azul P", 7, 8],
    ["Preto M", 6, 10],
    ["Branco M", 9, 11],
    ["Preto P", 14, 17],
  ] as const;
  return (
    <div
      className="moment-stock"
      style={{ "--delivery": at(delivery) } as CSSProperties}
    >
      <ol>
        {variants.map(([name, stock, days]) => (
          <li key={name} data-short={days < delivery ? "" : undefined}>
            <strong>{name}</strong>
            <span className="stock-units">
              {stock === 0 ? "zerada" : `${stock} peças`}
            </span>
            <span className="stock-days">
              <span
                data-empty={days === 0 ? "" : undefined}
                style={{ "--days": at(days) } as CSSProperties}
              >
                <b>{days === 0 ? "Já falta" : `${days} dias`}</b>
              </span>
            </span>
          </li>
        ))}
      </ol>
      <p>
        <span>Entrega, se pedir hoje: {delivery} dias</span>
      </p>
    </div>
  );
}

function Neccup() {
  const changes = [
    ["Classificação", "7º lugar", "6º lugar"],
    ["Pontos", "24", "27"],
    ["Artilheiro do time", "11 gols", "13 gols"],
    ["Camisa 5", "2 amarelos", "Suspenso"],
    ["Mata-mata", "Fora", "Nas quartas"],
  ];
  return (
    <div className="moment-match">
      <div className="match-score">
        <span>Fim de jogo</span>
        <p>
          <b>México</b>
          <strong>3</strong>
        </p>
        <p>
          <b>Itália</b>
          <strong>1</strong>
        </p>
      </div>
      <div>
        <h3>O que muda para o México</h3>
        <dl>
          {changes.map(([what, before, after]) => (
            <div key={what}>
              <dt>{what}</dt>
              <dd>
                <s>{before}</s>
                <ArrowRight aria-label="passa a" />
                <strong>{after}</strong>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function FastPhoto() {
  const formats = [
    ["polaroid", "Polaroid", "4×5", 1],
    ["classic", "Clássica", "10×15", 1],
    ["strip", "Tira", "a partir de 3 fotos", 3],
    ["square", "Quadrada", "1×1", 1],
  ] as const;
  return (
    <div className="moment-papers">
      {formats.map(([id, name, detail, count]) => (
        <figure key={id}>
          <div data-paper={id}>
            {Array.from({ length: count }, (_, i) => (
              <span key={i}>
                <Image
                  src="/work/fastphoto-foto.webp"
                  alt=""
                  fill
                  sizes="260px"
                />
              </span>
            ))}
          </div>
          <figcaption>
            <strong>{name}</strong> {detail}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Claraboia() {
  const works = [
    {
      name: "Um hotel",
      blocks: [
        ["Capa", 5],
        ["Fachadas", 4],
        ["Áreas internas", 4],
        ["Plantas", 3],
        ["Ficha com 8 campos", 2],
        ["Três arquitetas", 2],
      ],
    },
    {
      name: "Um café",
      blocks: [
        ["Capa", 5],
        ["Ambientes", 4],
        ["Ficha com 3 campos", 1.4],
        ["Uma arquiteta", 1.4],
      ],
    },
  ] as const;
  return (
    <div className="moment-pages">
      {works.map((work) => (
        <div key={work.name}>
          <h3>{work.name}</h3>
          <ol>
            {work.blocks.map(([label, size]) => (
              <li key={label} style={{ "--size": size } as CSSProperties}>
                {label}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function Exoplorer() {
  const planets = [
    ["HD 23472 d", 0.8],
    ["Terra", 1],
    ["TOI-220 b", 3],
    ["HD 16175 b", 12.8],
  ] as const;
  return (
    <ol className="moment-planets">
      {planets.map(([name, radius]) => (
        <li key={name} data-earth={name === "Terra" ? "" : undefined}>
          <span
            className="planet"
            style={{ "--radius": radius } as CSSProperties}
            aria-hidden="true"
          />
          <strong>{name}</strong>
          <span>
            {name === "Terra"
              ? "a nossa medida"
              : `${String(radius).replace(".", ",")} × o raio da Terra`}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Rafaela() {
  const photos = [
    "/work/rafaela-alma.webp",
    "/work/rafaela-bruma.webp",
    "/work/rafaela-arquiteta.webp",
  ];
  const layouts = [
    ["duo", "Dupla", "Duas vistas com o mesmo peso."],
    ["editorial", "Editorial", "Uma foto alta conduz, duas respondem."],
    ["mosaic", "Mosaico", "Abre com duas e desce para os detalhes."],
  ] as const;
  return (
    <div className="moment-layouts">
      {layouts.map(([id, name, text]) => (
        <figure key={id}>
          <div data-layout={id}>
            {(id === "duo"
              ? [0, 1]
              : id === "editorial"
                ? [2, 0, 1]
                : [1, 2, 0, 1, 2]
            ).map((photo, i) => (
              <span key={i}>
                <Image
                  src={photos[photo]}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 46vw, 20vw"
                />
              </span>
            ))}
          </div>
          <figcaption>
            <strong>{name}</strong> {text}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function SportHub() {
  const hours = [
    ["8h", ""],
    ["9h", "taken"],
    ["10h", "mine"],
    ["11h", "taken"],
    ["12h", ""],
    ["13h", ""],
  ];
  const label: Record<string, string> = {
    "": "Livre",
    taken: "Reservado",
    mine: "Seu grupo",
  };
  return (
    <div className="moment-day">
      <p>Sábado</p>
      <ol>
        {hours.map(([hour, state]) => (
          <li key={hour} data-state={state || undefined}>
            <strong>{hour}</strong>
            <span>{label[state]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function IdleNav() {
  // Posições em % de uma linha de dez minutos.
  const falls = [
    { at: 10, text: "Caiu" },
    { at: 30, text: "Tentou, 2 min depois" },
    { at: 70, text: "Tentou de novo, 4 min depois" },
  ];
  return (
    <div className="moment-uptime">
      {[1, 2, 3, 4].map((account) => (
        <div key={account} data-fell={account === 2 ? "" : undefined}>
          <strong>Conta {account}</strong>
          <span className="uptime-bar" aria-hidden="true" />
          {account === 2 && (
            <ol>
              {falls.map((fall) => (
                <li
                  key={fall.text}
                  style={{ "--at": `${fall.at}%` } as CSSProperties}
                >
                  {fall.text}
                </li>
              ))}
              <li className="uptime-back">e voltou com o mesmo login</li>
            </ol>
          )}
        </div>
      ))}
    </div>
  );
}

function CrossPlay() {
  return (
    <div className="moment-nest">
      <div>
        <p>
          <strong>Mac</strong> O computador do jogador
        </p>
        <div>
          <p>
            <strong>CrossPlay</strong> Mostra as capas e recebe o clique
          </p>
          <div>
            <p>
              <strong>Wine</strong> Faz o papel do Windows
            </p>
            <div>
              <p>
                <strong>Steam</strong> A versão de Windows abre o jogo
              </p>
              <div>
                <Image
                  src="/work/outer-wilds.webp"
                  alt="Capa de Outer Wilds"
                  width={300}
                  height={450}
                  sizes="180px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const moments: Record<string, () => ReactNode> = {
  footly: Footly,
  estoqueria: Estoqueria,
  "neccup-system": Neccup,
  "fast-photo": FastPhoto,
  "claraboia-arquitetura": Claraboia,
  exoplorer: Exoplorer,
  "rafaela-arquiteta": Rafaela,
  sporthub: SportHub,
  idlenav: IdleNav,
  crossplay: CrossPlay,
};

export function StudyMoment({
  slug,
  moment,
}: {
  slug: string;
  moment: {
    title: string;
    text: string;
    rules: { title: string; detail: string }[];
  };
}) {
  const Drawing = moments[slug];
  return (
    <section id="pratica" className="study-section study-wrap study-moment">
      <div className="moment-head">
        <h2>{moment.title}</h2>
        <p>{moment.text}</p>
      </div>
      {Drawing && <Drawing />}
      <dl className="moment-rules">
        {moment.rules.map((rule) => (
          <div key={rule.title}>
            <dt>{rule.title}</dt>
            <dd>{rule.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
