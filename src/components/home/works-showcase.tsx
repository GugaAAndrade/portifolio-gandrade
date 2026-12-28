import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { FeaturedWork } from "@/lib/data/profile";

/**
 * Trabalhos selecionados em mosaico: cada projeto na própria cor, com uma
 * tela inteira. O bloco todo leva ao estudo de caso.
 */
export function WorksShowcase({ works }: { works: FeaturedWork[] }) {
  return (
    <ul className="wk">
      {works.map((work) => (
        <li
          key={work.slug}
          className="wk-tile"
          data-project={work.slug}
          data-wide={work.screen ? "" : undefined}
          data-reveal
        >
          <p className="wk-meta">
            <span>{work.category}</span>
            <span className="wk-status">
              <span className="hm-pulse" /> {work.status}
            </span>
          </p>
          <div className="wk-text">
            <div>
              <h3>
                <Link href={`/projects/${work.slug}`}>{work.title}</Link>
              </h3>
              <p className="wk-question">{work.question}</p>
            </div>
            <div className="wk-more">
              <p className="wk-summary">{work.summary}</p>
              <div className="wk-links">
                <span className="wk-read" aria-hidden="true">
                  Ver o projeto <ArrowRight size={16} />
                </span>
                {work.url && (
                  <a
                    className="wk-site"
                    href={work.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {work.domain} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="wk-stack">{work.stack.join(" · ")}</p>
            </div>
          </div>
          <div className="wk-shot">
            {work.screen ? (
              <Image
                src={work.screen}
                alt={`Tela do ${work.title} no computador`}
                width={1280}
                height={820}
                sizes="(max-width: 1100px) 90vw, 680px"
              />
            ) : (
              work.phone && (
                <Image
                  src={work.phone}
                  alt={`Tela do ${work.title} no celular`}
                  width={750}
                  height={1624}
                  sizes="260px"
                />
              )
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
