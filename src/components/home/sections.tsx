import {
  ArrowUpRight,
  Award,
  Code2,
  GraduationCap,
  Database,
  Github,
  Globe,
  LayoutTemplate,
  MapPin,
  Rocket,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LiveIndex } from "@/components/home/live-index";
import {
  certifications,
  education,
  languages,
  hackathons,
  liveProjects,
  profile,
  publicRepos,
  services,
  spaceApps,
} from "@/lib/data/profile";
import type { GithubActivity } from "@/lib/github";

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="hm-label" data-index={index}>
      <span className="hm-label-key" aria-hidden="true" />
      <span className="hm-label-path">~/</span>
      {label.toLowerCase()}
    </p>
  );
}

/* ---------- Projetos no ar ---------- */

export function LiveProjects() {
  const withUrl = liveProjects.filter((p) => p.url).length;
  return (
    <section className="hm-live" aria-labelledby="no-ar-titulo">
      <div className="hm-wrap">
        <div className="hm-live-head" data-reveal>
          <h2 id="no-ar-titulo">Projetos no ar</h2>
          <p>
            O que eu construí e dá para abrir agora: produtos próprios, sites de
            clientes, projetos em equipe e código público.
          </p>
        </div>
        <dl className="hm-live-counts">
          <div>
            <dt>{String(liveProjects.length).padStart(2, "0")}</dt>
            <dd>Produtos e sites</dd>
          </div>
          <div>
            <dt>{String(withUrl).padStart(2, "0")}</dt>
            <dd>Com domínio público</dd>
          </div>
          <div>
            <dt>{String(publicRepos.length).padStart(2, "0")}</dt>
            <dd>Repositórios públicos</dd>
          </div>
        </dl>

        <LiveIndex projects={liveProjects} />

        <div className="hm-repos">
          <div className="hm-repos-head">
            <h3>Repositórios públicos</h3>
            <p>Código que dá para ler inteiro.</p>
          </div>
          <ul>
            {publicRepos.map((repo, i) => (
              <li
                key={repo.name}
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
              >
                <a
                  href={`${profile.github}/${repo.name}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <small>
                    <Github size={12} /> {profile.githubUser}/{repo.name}
                  </small>
                  <strong>{repo.title}</strong>
                  <p>{repo.description}</p>
                  <span className="hm-repo-foot">
                    <span>{repo.stack.join(" · ")}</span>
                    <span>
                      Ver código <ArrowUpRight size={12} />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sobre ---------- */

export function About() {
  return (
    <section id="sobre" className="hm-section hm-about">
      <div className="hm-wrap">
        <SectionLabel index="02" label="Sobre" />
        <div className="hm-about-grid">
          <figure className="hm-about-photo">
            <Image
              src="/profile/gustavo-space-apps.webp"
              width={800}
              height={1000}
              alt="Gustavo Andrade programando no NASA Space Apps"
              sizes="(max-width: 900px) 90vw, 30vw"
            />
            <figcaption>
              <MapPin size={13} /> Aracaju, SE
            </figcaption>
          </figure>
          <div className="hm-about-body">
            <h2 className="hm-h2" data-reveal>
              Uno desenvolvimento web, automação e IA{" "}
              <em>
                para transformar rotina manual em sistemas que funcionam
                sozinhos.
              </em>
            </h2>
            <div className="hm-about-cols" data-reveal>
              <div>
                <p>
                  Sou Gustavo, desenvolvedor full stack de Aracaju, formado em
                  Ciência da Computação pela Unit. Comecei em 2023 no
                  BaneseLabs, o programa de formação do Banese, e passei dois
                  anos automatizando processos do banco com Python e RPA.
                </p>
                <p>
                  Em 2025, na CASSE, desenhei APIs em Java e C# para integrar
                  os sistemas de negócio, escrevi automações em Python e usei
                  SQL para validar e otimizar dados. No mesmo período fui
                  mentor dos cursos de TI na Unit.
                </p>
              </div>
              <div>
                <p>
                  Fora do expediente, construo produtos completos: a
                  plataforma da NECCUP, o totem do FastPhoto e o Footly, que
                  coloquei em produção com uma base de mais de 2.300 jogadores
                  coletada pela minha própria API.
                </p>
                <p>
                  Aprendi que a maior parte dos problemas não é de código, é
                  de processo.{" "}
                  <span className="hm-muted">
                    Por isso começo entendendo a dor real de quem vai usar.
                  </span>
                </p>
              </div>
            </div>
            <dl className="hm-about-facts" data-reveal>
              <div>
                <dt>
                  <MapPin size={14} /> Baseado em
                </dt>
                <dd>
                  Aracaju, Sergipe, Brasil
                  <small>Remoto ou presencial</small>
                </dd>
              </div>
              <div>
                <dt>
                  <Code2 size={14} /> Foco
                </dt>
                <dd>
                  Full stack e automação
                  <small>Next.js · Python · PostgreSQL</small>
                </dd>
              </div>
              <div>
                <dt>
                  <Github size={14} /> Código
                </dt>
                <dd>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    github.com/{profile.githubUser} <ArrowUpRight size={12} />
                  </a>
                  <small>No GitHub desde 2022</small>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- GitHub ---------- */

const months = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

export function GithubSection({ activity }: { activity: GithubActivity | null }) {
  if (!activity) return null;
  const first = new Date(`${activity.days[0].date}T12:00:00Z`).getUTCDay();
  const cells = [
    ...Array.from({ length: first }, () => null),
    ...activity.days,
  ];
  const weeks: (typeof cells)[] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const monthLabels = weeks.map((week, i) => {
    const day = week.find(Boolean);
    if (!day) return "";
    const date = new Date(`${day.date}T12:00:00Z`);
    const prev = weeks[i - 1]?.find(Boolean);
    const prevMonth = prev ? new Date(`${prev.date}T12:00:00Z`).getUTCMonth() : -1;
    return date.getUTCMonth() !== prevMonth ? months[date.getUTCMonth()] : "";
  });

  return (
    <section id="github" className="hm-section hm-github">
      <div className="hm-wrap">
        <SectionLabel index="04" label="No GitHub" />
        <div className="hm-gh-head">
          <p className="hm-gh-total">
            <strong>{activity.total.toLocaleString("pt-BR")}</strong>{" "}
            contribuições no último ano
          </p>
          <dl className="hm-gh-stats">
            <div>
              <dt>Maior sequência</dt>
              <dd>{activity.longestStreak} dias</dd>
            </div>
            <div>
              <dt>Dias com contribuição</dt>
              <dd>{activity.activeDays} dias</dd>
            </div>
            <div>
              <dt>Dia mais ativo</dt>
              <dd>{activity.busiestWeekday}</dd>
            </div>
          </dl>
        </div>
        <div className="hm-gh-card" data-reveal>
          <div className="hm-gh-scroll">
            <div
              className="hm-gh-grid"
              style={{ "--weeks": weeks.length } as React.CSSProperties}
            >
              <div className="hm-gh-months" aria-hidden="true">
                {monthLabels.map((label, i) => (
                  <span key={i}>{label}</span>
                ))}
              </div>
              <div className="hm-gh-days" aria-hidden="true">
                <span />
                <span>Seg</span>
                <span />
                <span>Qua</span>
                <span />
                <span>Sex</span>
                <span />
              </div>
              <div className="hm-gh-cells" role="img" aria-label={`${activity.total} contribuições no último ano`}>
                {weeks.map((week, w) => (
                  <div key={w}>
                    {week.map((day, d) =>
                      day ? (
                        <i
                          key={d}
                          data-level={day.level}
                          style={{ "--w": w } as React.CSSProperties}
                          title={`${day.count} contribuições em ${new Date(`${day.date}T12:00:00Z`).toLocaleDateString("pt-BR")}`}
                        />
                      ) : (
                        <i key={d} data-empty />
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="hm-gh-legend">
            <span>Passe o mouse em um dia para ver as contribuições.</span>
            <span className="hm-gh-scale">
              menos <i data-level="0" /> <i data-level="1" /> <i data-level="2" />{" "}
              <i data-level="3" /> <i data-level="4" /> mais
            </span>
          </div>
        </div>
        <div className="hm-gh-foot">
          <a href={profile.github} target="_blank" rel="noreferrer">
            Ver perfil no GitHub <ArrowUpRight size={14} />
          </a>
          <span>Dados públicos do GitHub, atualizados a cada 6 horas.</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Serviços ---------- */

const serviceIcons = {
  layout: LayoutTemplate,
  database: Database,
  workflow: Workflow,
  globe: Globe,
};

export function Services() {
  return (
    <section id="servicos" className="hm-section hm-services">
      <div className="hm-wrap">
        <SectionLabel index="07" label="O que eu faço" />
        <div className="hm-services-head">
          <h2 className="hm-h2">
            Quatro frentes, cada uma com <em>um trabalho que a comprova.</em>
          </h2>
          <Link href="#contato" className="hm-text-link">
            Conversar sobre um projeto <ArrowUpRight size={14} />
          </Link>
        </div>
        <ul className="hm-services-grid">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li
                key={service.title}
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
              >
                <div className="hm-service-top">
                  <span className="hm-icon-box">
                    <Icon size={17} />
                  </span>
                  <span className="hm-service-n">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link href={`/projects/${service.slug}`} className="hm-service-case">
                  <small>Case</small>
                  {service.example} <ArrowUpRight size={13} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Formação ---------- */

export function Education() {
  return (
    <section id="formacao" className="hm-section hm-education">
      <div className="hm-wrap">
        <SectionLabel index="06" label="Formação" />
        <div className="hm-edu-grid">
          <div className="hm-edu-main" data-reveal>
            <h2 className="hm-edu-title">
              <span className="hm-icon-box hm-icon-wine">
                <GraduationCap size={18} />
              </span>
              Formação e certificações
            </h2>
            <div className="hm-edu-card">
              <strong>{education.course}</strong>
              <span>{education.school}</span>
              <small>{education.period} · concluído</small>
            </div>
            <div className="hm-edu-card hm-edu-langs">
              <strong>Idiomas</strong>
              {languages.map((lang) => (
                <span key={lang.name}>
                  {lang.name} · {lang.level}
                </span>
              ))}
            </div>
          </div>
          <ul className="hm-certs">
            {certifications.map((cert, i) => (
              <li
                key={cert.title}
                data-reveal
                data-highlight={cert.highlight || undefined}
                style={{ "--i": i % 3 } as React.CSSProperties}
              >
                <Award size={15} />
                <div>
                  <strong>{cert.title}</strong>
                  <small>
                    {cert.issuer} · {cert.date}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Hackathons ---------- */

export function Hackathons() {
  const nominees = hackathons.filter((h) => h.nominee).length;
  const spaceAppsEditions = hackathons.filter(
    (h) => h.event === "NASA Space Apps",
  ).length;
  return (
    <section id="hackathons" className="hm-section hk">
      <div className="hm-wrap">
        <SectionLabel index="04" label="Hackathons" />
        <h2 className="hm-h2 hm-h2-spaced" data-reveal>
          Quatro hackathons em Aracaju.{" "}
          <em>Duas indicações a Global Nominee no NASA Space Apps.</em>
        </h2>
        <div className="hk-grid">
          <aside className="hk-aside" data-reveal>
            <div className="hk-photos">
              {spaceApps.photos.map((photo, i) => (
                <figure key={photo.src} className={`hk-photo hk-photo-${i + 1}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 900px) 70vw, 24vw"
                  />
                </figure>
              ))}
              <span className="hk-badge">
                <Rocket size={14} /> NASA Space Apps
              </span>
            </div>
            <p className="hk-intro">
              Participei de todas as edições do NASA Space Apps desde 2023 com
              a mesma equipe, a <strong>{spaceApps.team}</strong>, no evento
              local de {spaceApps.city}. Em 2024 também levei para o Hackathon
              For Education uma ideia de ensino de idiomas com IA.
            </p>
            <dl className="hk-numbers">
              <div>
                <dt>{hackathons.length}</dt>
                <dd>hackathons</dd>
              </div>
              <div>
                <dt>{nominees}</dt>
                <dd>Global Nominee</dd>
              </div>
              <div>
                <dt>{spaceAppsEditions}</dt>
                <dd>edições do Space Apps</dd>
              </div>
            </dl>
          </aside>

          <ol className="hk-list">
            {hackathons.map((hack, i) => (
              <li
                key={`${hack.year}-${hack.project}`}
                className="hk-entry"
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
              >
                <header>
                  <span className="hk-year">{hack.year}</span>
                  <span className="hk-event">{hack.event}</span>
                  {hack.nominee && (
                    <span className="hk-nominee">
                      <Award size={13} /> Global Nominee
                    </span>
                  )}
                </header>
                <h3>{hack.project}</h3>
                <p className="hk-challenge">
                  <span className="wk-tag">desafio</span> {hack.challenge}
                </p>
                <p className="hk-summary">{hack.summary}</p>
                <ul className="hk-built">
                  {hack.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="hk-foot">
                  <ul className="hk-stack">
                    {hack.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <span className="hk-links">
                    {hack.projectSlug && (
                      <Link href={`/projects/${hack.projectSlug}`}>
                        Estudo de caso <ArrowUpRight size={13} />
                      </Link>
                    )}
                    {hack.url && (
                      <a href={hack.url} target="_blank" rel="noreferrer">
                        Página na NASA <ArrowUpRight size={13} />
                      </a>
                    )}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
