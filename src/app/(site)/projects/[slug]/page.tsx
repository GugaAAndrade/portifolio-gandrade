import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InterfaceTour } from "@/components/projects/interface-tour";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { caseStudies } from "@/lib/data/case-studies";
import { isLegacyProject } from "@/lib/data/seed";
import { getProjectBySlug, getProjects } from "@/lib/db/projects";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";
import "./case-study.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project)
    return {
      title: "Projeto não encontrado",
      robots: { index: false, follow: true },
    };

  const canonical = `/projects/${project.slug}`;
  const image = absoluteUrl(
    caseStudies[slug]?.screen.src || project.coverImage || "/icon",
  );
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical },
    keywords: [...project.tags, ...project.stack],
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      url: canonical,
      type: "article",
      images: [{ url: image, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: [image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((record) => record.slug === slug);
  if (!project) notFound();

  const story = caseStudies[slug];
  const legacy = isLegacyProject(slug);
  const publishedAt = new Date(project.createdAt);
  const year = publishedAt.getUTCFullYear();
  const gallery = [
    ...new Set(
      [
        story?.screen.src,
        project.coverImage,
        ...project.galleryImages,
        project.fallbackCoverImage,
      ].filter((url): url is string => Boolean(url)),
    ),
  ];
  const works = projects.filter((record) => !isLegacyProject(record.slug));
  const currentIndex = works.findIndex((record) => record.slug === slug);
  const next =
    works.length > 0 ? works[(currentIndex + 1) % works.length] : undefined;
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortDescription,
    url: absoluteUrl(`/projects/${project.slug}`),
    image: gallery.map(absoluteUrl),
    datePublished: publishedAt.toISOString(),
    author: { "@type": "Person", name: "Gustavo Andrade", url: getSiteUrl() },
  };

  return (
    <article className="study" data-project={project.slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="study-hero">
        <div className="study-wrap">
          <Link className="study-back" href="/projects">
            <ArrowLeft size={16} aria-hidden="true" /> Arquivo de projetos
          </Link>
          <div className="study-hero-grid" data-media={gallery.length > 0}>
            <div className="study-heading">
              <p className="study-kicker">
                <span />
                {legacy
                  ? "Escopo de serviço"
                  : story
                    ? "Estudo de caso"
                    : "Projeto"}{" "}
                / {year}
              </p>
              <h1>{project.title}</h1>
              <p className="study-summary">{project.shortDescription}</p>
              <div className="study-actions">
                <a
                  href={story ? "#desafio" : "#entrega"}
                  className="study-action"
                >
                  {story ? "Ler estudo" : "Ver detalhes"}{" "}
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
                {project.liveUrl && (
                  <a
                    className="study-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visitar projeto{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    className="study-link"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Repositório <Github size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
            {gallery.length > 0 && (
              <ProjectGallery
                key={slug}
                images={gallery}
                title={project.title}
                captions={
                  story
                    ? { [story.screen.src]: story.screen.caption }
                    : undefined
                }
              />
            )}
          </div>
          <dl className="study-credits">
            <div>
              <dt>{story ? "Atuação" : "Autoria"}</dt>
              <dd>{story?.role ?? "Gustavo Andrade"}</dd>
            </div>
            {project.tags.length > 0 && (
              <div>
                <dt>Área</dt>
                <dd>{project.tags.join(" · ")}</dd>
              </div>
            )}
            {project.stack.length > 0 && (
              <div>
                <dt>Tecnologias</dt>
                <dd>{project.stack.join(" · ")}</dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <div className="study-wrap study-reading">
        <aside className="study-contents">
          <nav aria-label="Seções deste projeto">
            <span className="study-label">Nesta página</span>
            {story && (
              <>
                <a href="#desafio">O desafio</a>
                <a href="#decisoes">As decisões</a>
                <a href="#interface">Por dentro da interface</a>
              </>
            )}
            <a href="#entrega">{legacy ? "O escopo" : "A entrega"}</a>
            {story && <a href="#implementacao">Implementação</a>}
          </nav>
        </aside>

        <div className="study-copy">
          {story && (
            <>
              <section id="desafio" className="study-chapter study-opening">
                <p className="study-label">O desafio</p>
                <h2>{story.question}</h2>
                <p>{story.challenge}</p>
              </section>
              <section id="decisoes" className="study-chapter">
                <h2 className="study-section-title">As decisões</h2>
                <div className="study-decisions">
                  {story.decisions.map((decision) => (
                    <div key={decision.title} className="study-decision">
                      <ArrowDownRight
                        size={24}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                      <div>
                        <h3>{decision.title}</h3>
                        <p>{decision.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
          {story && (
            <InterfaceTour
              slug={slug}
              src={story.screen.src}
              title={project.title}
            />
          )}
          <section id="entrega" className="study-chapter">
            <h2 className="study-section-title">
              {legacy ? "O escopo" : "O que foi entregue"}
            </h2>
            {project.fullDescription
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            {story && (
              <ol className="study-flow" aria-label="Fluxo do produto">
                {story.workflow.map((step) => (
                  <li key={step.title}>
                    <span>{step.title}</span>
                    <p>{step.detail}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>
          {story && (
            <section id="implementacao" className="study-chapter">
              <h2 className="study-section-title">Implementação</h2>
              <p>{story.implementation}</p>
            </section>
          )}
          <Link href="/contact" className="study-link study-contact">
            Conversar sobre este projeto{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {next && next.slug !== slug && (
        <Link href={`/projects/${next.slug}`} className="study-next">
          <div className="study-wrap">
            <span className="study-label">Próximo projeto</span>
            <div>
              <strong>{next.title}</strong>
              <ArrowRight size={64} strokeWidth={1.1} aria-hidden="true" />
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}
