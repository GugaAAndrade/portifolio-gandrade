import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InterfaceTour } from "@/components/projects/interface-tour";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { StudyFlow } from "@/components/projects/study-flow";
import { StudyNav } from "@/components/projects/study-nav";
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
  // Projects without a case study keep the cover in the frame.
  const screen = story?.screen.src ?? project.coverImage;
  const captions = Object.fromEntries(
    (story?.more ?? []).map((item) => [item.src, item.caption]),
  );
  const gallery = [
    ...new Set([...Object.keys(captions), ...project.galleryImages]),
  ].filter(
    (src) =>
      src !== screen && !story?.scenes.some((scene) => scene.src === src),
  );
  const paragraphs = project.fullDescription.split(/\n\s*\n/).filter(Boolean);
  const sections = [
    ...(story
      ? [
          { id: "desafio", label: "O desafio" },
          { id: "decisoes", label: "Decisões" },
          { id: "interface", label: "Interface" },
        ]
      : []),
    { id: "entrega", label: legacy ? "O escopo" : "A entrega" },
    ...(gallery.length > 0 ? [{ id: "telas", label: "Telas" }] : []),
    ...(story ? [{ id: "implementacao", label: "Implementação" }] : []),
  ];
  const works = projects.filter((record) => !isLegacyProject(record.slug));
  const currentIndex = works.findIndex((record) => record.slug === slug);
  const next =
    works.length > 0 ? works[(currentIndex + 1) % works.length] : undefined;
  const nextImage =
    next && (caseStudies[next.slug]?.screen.src ?? next.coverImage);
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortDescription,
    url: absoluteUrl(`/projects/${project.slug}`),
    image: [screen, ...gallery]
      .filter((src): src is string => Boolean(src))
      .map(absoluteUrl),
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
          <div className="study-hero-grid" data-media={Boolean(screen)}>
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
              <p
                className="study-summary"
                data-long={project.shortDescription.length > 220 || undefined}
              >
                {project.shortDescription}
              </p>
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
            {screen && (
              <figure
                className="study-stage"
                data-phone={story?.mobile ? "" : undefined}
              >
                <div className="study-window">
                  <div className="tour-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <strong>{project.title}</strong>
                  </div>
                  <Image
                    src={screen}
                    alt={story?.screen.caption ?? `Tela de ${project.title}`}
                    width={1280}
                    height={820}
                    sizes="(max-width: 900px) 92vw, 60vw"
                    priority
                    unoptimized={/^https?:/i.test(screen)}
                  />
                </div>
                {story?.mobile && (
                  <div className="study-phone">
                    <Image
                      src={story.mobile}
                      alt={`${project.title} no celular`}
                      width={750}
                      height={1624}
                      sizes="(max-width: 900px) 26vw, 190px"
                      priority
                    />
                  </div>
                )}
                {story?.note && (
                  <figcaption className="study-note">{story.note}</figcaption>
                )}
              </figure>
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

      {sections.length > 1 && (
        <StudyNav
          title={project.title}
          sections={sections}
          liveUrl={project.liveUrl}
        />
      )}

      {story && (
        <>
          <section id="desafio" className="study-section study-wrap">
            <p className="study-label">O desafio</p>
            <h2 className="study-question">{story.question}</h2>
            <p className="study-challenge">{story.challenge}</p>
          </section>
          <section id="decisoes" className="study-section study-wrap">
            <h2 className="study-section-title">O que podia dar errado</h2>
            <ol className="study-risks">
              {story.decisions.map((decision) => (
                <li key={decision.title}>
                  <p className="study-risk">{decision.risk}</p>
                  <div className="study-answer">
                    <span className="study-answer-label">
                      <Check size={15} strokeWidth={3} aria-hidden="true" /> A
                      decisão
                    </span>
                    <h3>{decision.title}</h3>
                    <p>{decision.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <InterfaceTour scenes={story.scenes} title={project.title} />
        </>
      )}

      <section id="entrega" className="study-section study-wrap">
        <div className="study-delivery">
          <div>
            <h2 className="study-section-title">
              {legacy ? "O escopo" : "O que foi entregue"}
            </h2>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {story && (
            <ol className="study-steps" aria-label="Fluxo do produto">
              {story.workflow.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {gallery.length > 0 && (
        <section id="telas" className="study-section study-wrap study-screens">
          <h2 className="study-section-title">Outras telas</h2>
          <ProjectGallery
            key={slug}
            images={gallery}
            title={project.title}
            captions={captions}
          />
        </section>
      )}

      {story && (
        <section id="implementacao" className="study-section study-wrap">
          <div className="study-build">
            <h2 className="study-section-title">Implementação</h2>
            <div>
              <p>{story.implementation}</p>
              <ul className="study-stack" aria-label="Tecnologias">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <StudyFlow {...story.flow} />
        </section>
      )}

      <div className="study-wrap study-close">
        <p>Quer algo parecido no seu projeto?</p>
        <Link href="/contact" className="study-action">
          Conversar sobre isso <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {next && next.slug !== slug && (
        <Link href={`/projects/${next.slug}`} className="study-next">
          <div className="study-wrap">
            <div>
              <span className="study-label">Próximo projeto</span>
              <strong>{next.title}</strong>
              <p>{next.tags.join(" · ")}</p>
              <ArrowRight size={44} strokeWidth={1.2} aria-hidden="true" />
            </div>
            {nextImage && (
              <div className="study-next-image">
                <Image
                  src={nextImage}
                  alt=""
                  width={1280}
                  height={820}
                  sizes="(max-width: 900px) 92vw, 46vw"
                  unoptimized={/^https?:/i.test(nextImage)}
                />
              </div>
            )}
          </div>
        </Link>
      )}
    </article>
  );
}
