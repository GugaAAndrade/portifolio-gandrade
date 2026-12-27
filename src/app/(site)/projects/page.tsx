import { ArrowUpRight, Layers3 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { caseStudies } from "@/lib/data/case-studies";
import { isLegacyProject } from "@/lib/data/seed";
import { getProjects } from "@/lib/db/projects";
import "@/components/projects/inner-pages.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Explore os projetos de Gustavo Andrade por nome, categoria ou tecnologia.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const work = projects
    .filter((project) => !isLegacyProject(project.slug))
    .map((project) => {
      const screen = caseStudies[project.slug]?.screen;
      if (!screen) return project;
      return {
        ...project,
        coverImage: screen.card ?? screen.src,
        fallbackCoverImage: project.fallbackCoverImage ?? project.coverImage,
      };
    });
  const services = projects.filter((project) => isLegacyProject(project.slug));
  const prints = [
    {
      slug: "claraboia-arquitetura",
      image: "/work/claraboia-arquitetura.webp",
    },
    { slug: "footly", image: "/work/footly.webp" },
  ].flatMap((print) => {
    const project = work.find((item) => item.slug === print.slug);
    return project ? [{ ...print, title: project.title }] : [];
  });

  return (
    <div className="portfolio-inner archive-page">
      <div className="inner-wrap">
        <header className="archive-intro">
          <div>
            <p className="inner-kicker">
              <span aria-hidden="true" /> Portfólio de desenvolvimento
            </p>
            <h1 className="inner-title">
              Arquivo de
              <br />
              <em>projetos.</em>
            </h1>
            <p className="inner-intro-note">
              Do placar ao vivo da NECCUP à fila de impressão do FastPhoto,
              estes são os sites, jogos e sistemas em que trabalhei.
            </p>
          </div>
          {prints.length > 0 && (
            <div className="archive-prints" aria-label="Destaques do arquivo">
              {prints.map((print) => (
                <Link
                  key={print.slug}
                  className="archive-print"
                  href={`/projects/${print.slug}`}
                >
                  <span className="archive-print-image">
                    <Image
                      src={print.image}
                      alt=""
                      fill
                      loading="eager"
                      sizes="(max-width: 700px) 180px, (max-width: 1400px) 24vw, 330px"
                    />
                  </span>
                  <span className="archive-print-caption">
                    {print.title}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </header>
        <ProjectsExplorer projects={work} />
        {services.length > 0 && (
          <aside className="archive-services">
            <div className="archive-service-heading">
              <Layers3 size={19} aria-hidden="true" />
              <h2>Escopos de serviço</h2>
            </div>
            <div className="archive-service-links">
              {services.map((project) => (
                <Link href={`/projects/${project.slug}`} key={project.slug}>
                  {project.title} <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
