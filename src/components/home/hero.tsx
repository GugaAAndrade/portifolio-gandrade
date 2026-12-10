import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Cog,
  FileSpreadsheet,
  MessageCircle,
  MonitorCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/data/profile";

const pipeline = [
  { icon: FileSpreadsheet, label: "Processo manual", hint: "planilhas, e-mails, cópia e cola" },
  { icon: Cog, label: "Automação", hint: "regras, integrações e IA" },
  { icon: MonitorCheck, label: "Sistema no ar", hint: "rodando todo dia" },
];

const logLines = [
  "entrada recebida e validada",
  "regras de negócio aplicadas",
  "dados gravados no banco",
  "painel atualizado",
];

export function Hero({ projectCount }: { projectCount: number }) {
  return (
    <section id="inicio" className="hx">
      <div className="hx-grid-bg" aria-hidden="true" />
      <div className="hm-wrap hx-layout">
        <div className="hx-copy">
          <p className="hx-tag hm-rise" style={{ "--d": "0ms" } as React.CSSProperties}>
            <span className="hx-tag-dot" />
            {profile.name} · {profile.role}
          </p>
          <h1 className="hx-title">
            {["Transformo processos", "manuais em sistemas", "que rodam todo dia."].map(
              (line, i) => (
                <span key={line} className="hm-line">
                  <span style={{ "--d": `${80 + i * 90}ms` } as React.CSSProperties}>
                    {i === 2 ? (
                      <>
                        que <mark>rodam todo dia.</mark>
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ),
            )}
          </h1>
          <p className="hx-bio hm-rise" style={{ "--d": "380ms" } as React.CSSProperties}>
            Aplicações web, integrações e automações com IA, do banco de dados à
            tela. Aprendi isso automatizando processos de banco e saúde no Banese
            e na CASSE.
          </p>
          <div className="hx-actions hm-rise" style={{ "--d": "460ms" } as React.CSSProperties}>
            <Link href="#projetos" className="hx-btn hx-btn-amber">
              Ver trabalhos <ArrowDown size={16} />
            </Link>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hx-btn hx-btn-line"
            >
              <MessageCircle size={16} /> Conversar no WhatsApp
            </a>
          </div>
          <dl className="hx-meta hm-rise" style={{ "--d": "540ms" } as React.CSSProperties}>
            <div>
              <dt>status</dt>
              <dd>
                <Link href="#contato" className="hm-status">
                  <span className="hm-pulse" /> aberto a oportunidades
                </Link>
              </dd>
            </div>
            <div>
              <dt>local</dt>
              <dd>{profile.city} · UTC−3</dd>
            </div>
            <div>
              <dt>arquivo</dt>
              <dd>
                <Link href="/projects" className="hx-meta-link">
                  {projectCount} projetos <ArrowUpRight size={13} />
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        <div className="hx-visual hm-rise" style={{ "--d": "240ms" } as React.CSSProperties}>
          <div className="hx-photo">
            <Image
              src="/profile/gustavo-hero.webp"
              alt="Retrato de Gustavo Andrade sorrindo, de braços cruzados"
              width={900}
              height={1258}
              priority
              sizes="(max-width: 900px) 80vw, 34vw"
            />
            <span className="hx-photo-tag">
              full stack · automação
            </span>
          </div>

          <div className="hx-flow" aria-label="Como eu trabalho">
            <p className="hx-flow-head">
              <span>fluxo.run</span>
              <span className="hx-flow-badge">em execução</span>
            </p>
            <ol className="hx-steps">
              {pipeline.map(({ icon: Icon, label, hint }, i) => (
                <li key={label} style={{ "--s": i } as React.CSSProperties}>
                  <span className="hx-step-icon">
                    <Icon size={16} />
                  </span>
                  <span>
                    <strong>{label}</strong>
                    <small>{hint}</small>
                  </span>
                </li>
              ))}
            </ol>
            <ul className="hx-log" aria-hidden="true">
              {logLines.map((line, i) => (
                <li key={line} style={{ "--l": i } as React.CSSProperties}>
                  <Check size={12} /> {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  plain?: boolean;
};

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section className="hx-stats" aria-label="Números">
      <div className="hm-wrap">
        <ul>
          {stats.map((stat, i) => (
            <li key={stat.label} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <strong data-count={stat.value} data-plain={stat.plain ? "" : undefined}>
                {stat.prefix}
                <span>{stat.plain ? stat.value : stat.value.toLocaleString("pt-BR")}</span>
                {stat.suffix}
              </strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
