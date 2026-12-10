import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Camera,
  Gamepad2,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import type { FeaturedWork } from "@/lib/data/profile";

const icons = {
  gamepad: Gamepad2,
  trophy: Trophy,
  camera: Camera,
  boxes: Boxes,
};

/**
 * Trabalhos selecionados como fichas de caso que se empilham na rolagem:
 * cada ficha gruda no topo e a próxima desliza por cima.
 */
export function WorksShowcase({ works }: { works: FeaturedWork[] }) {
  return (
    <ol className="wk">
      {works.map((work, i) => {
        const Icon = icons[work.icon];
        return (
          <li
            key={work.slug}
            className="wk-item"
            style={{ "--i": i, "--n": works.length } as React.CSSProperties}
          >
            <article className="wk-card" data-reveal>
              <header className="wk-top">
                <span className="wk-file">
                  caso {String(i + 1).padStart(2, "0")}
                  <span>/{String(works.length).padStart(2, "0")}</span>
                </span>
                <span className="wk-cat">
                  <Icon size={14} /> {work.category}
                </span>
                <span className="wk-status">
                  <span className="hm-pulse" /> {work.status}
                </span>
              </header>

              <div className="wk-body">
                <div className="wk-main">
                  <h3>{work.title}</h3>
                  <p className="wk-summary">{work.summary}</p>
                  <ul className="wk-stack">
                    {work.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="wk-actions">
                    <Link href={`/projects/${work.slug}`} className="hx-btn hx-btn-amber">
                      Ler o estudo de caso <ArrowRight size={15} />
                    </Link>
                    {work.url ? (
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noreferrer"
                        className="wk-note"
                      >
                        {work.note} <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="wk-note">{work.note}</span>
                    )}
                  </div>
                </div>

                <div className="wk-side">
                  <div className="wk-ba">
                    <div className="wk-before">
                      <span className="wk-tag">antes</span>
                      <p>{work.problem}</p>
                    </div>
                    <div className="wk-after">
                      <span className="wk-tag">depois</span>
                      <p>{work.solution}</p>
                    </div>
                  </div>

                  <div className="wk-trace">
                    <p className="wk-trace-head">{work.flowTitle}</p>
                    <ol>
                      {work.flow.map((step, s) => (
                        <li key={step.title} style={{ "--s": s } as React.CSSProperties}>
                          <span className="wk-trace-n">{s + 1}</span>
                          <strong>{step.title}</strong>
                          <small>{step.detail}</small>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
