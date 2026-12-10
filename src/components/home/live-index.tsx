"use client";

import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { LiveProject } from "@/lib/data/profile";

/**
 * Lista de projetos no ar com uma tela de prévia fixa ao lado.
 * Passar o mouse (ou focar/tocar) numa linha troca a prévia.
 */
export function LiveIndex({ projects }: { projects: LiveProject[] }) {
  const [active, setActive] = useState(0);
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  const project = projects[active];
  const showMobile = view === "mobile" && Boolean(project.mobile);

  function select(i: number) {
    setActive(i);
    if (!projects[i].mobile) setView("desktop");
  }

  return (
    <div className="lx">
      <div className="lx-preview" data-reveal>
        <div className="lx-screen" data-view={showMobile ? "mobile" : "desktop"}>
          {projects.map((p, i) => (
            <Image
              key={p.slug}
              className="lx-shot"
              data-on={i === active && !showMobile ? "" : undefined}
              src={p.screen}
              alt={i === active ? `Tela do projeto ${p.title} no computador` : ""}
              aria-hidden={i !== active}
              width={1280}
              height={820}
              sizes="(max-width: 900px) 92vw, 52vw"
              priority={i === 0}
            />
          ))}
          {project.mobile && (
            <div className="lx-phone" data-on={showMobile ? "" : undefined}>
              <Image
                key={project.mobile}
                src={project.mobile}
                alt={`Tela do projeto ${project.title} no celular`}
                width={750}
                height={1624}
                sizes="220px"
              />
            </div>
          )}
          <span className="lx-scan" key={`${project.slug}-${view}`} aria-hidden="true" />
        </div>

        <div className="lx-bar">
          <span className="lx-domain">
            <span className="hm-pulse" /> {project.domain}
          </span>
          {project.mobile ? (
            <span className="lx-toggle" role="group" aria-label="Tamanho da tela">
              <button
                type="button"
                aria-pressed={!showMobile}
                aria-label="Ver no computador"
                onClick={() => setView("desktop")}
              >
                <Monitor size={14} />
              </button>
              <button
                type="button"
                aria-pressed={showMobile}
                aria-label="Ver no celular"
                onClick={() => setView("mobile")}
              >
                <Smartphone size={14} />
              </button>
            </span>
          ) : null}
        </div>

        <div className="lx-info" key={project.slug}>
          <p>{project.description}</p>
          <ul className="lx-stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="lx-links">
            <Link href={`/projects/${project.slug}`} className="hx-btn hx-btn-amber">
              Estudo de caso <ArrowUpRight size={15} />
            </Link>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="hx-btn hx-btn-line"
              >
                Abrir site <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </div>

      <ol className="lx-list">
        {projects.map((p, i) => (
          <li
            key={p.slug}
            data-reveal
            style={{ "--i": i } as React.CSSProperties}
          >
            <button
              type="button"
              className="lx-row"
              aria-pressed={i === active}
              onPointerEnter={(e) => e.pointerType === "mouse" && select(i)}
              onFocus={() => select(i)}
              onClick={() => select(i)}
            >
              <span className="lx-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="lx-name">
                <strong>{p.title}</strong>
                <small>{p.category}</small>
              </span>
              <span className="lx-row-domain">{p.domain}</span>
              <ArrowUpRight className="lx-arrow" size={18} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
