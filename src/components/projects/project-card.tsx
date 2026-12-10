"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  const [failed, setFailed] = useState<string[]>([]);
  const image = [
    project.coverImage,
    project.fallbackCoverImage,
    ...project.galleryImages,
  ].find(
    (src): src is string =>
      typeof src === "string" && src.length > 0 && !failed.includes(src),
  );
  const bundledCover = project.fallbackCoverImage;
  const hasBundledPreview =
    bundledCover?.startsWith("/work/") &&
    image?.startsWith("http") &&
    !failed.includes(bundledCover);
  const year = new Date(project.createdAt).getUTCFullYear();

  return (
    <Link
      className="archive-entry"
      href={`/projects/${project.slug}`}
      aria-label={`Conhecer ${project.title}`}
    >
      <div
        className="entry-media"
        style={
          hasBundledPreview
            ? { backgroundImage: `url("${bundledCover}")` }
            : undefined
        }
      >
        {image ? (
          <Image
            src={image}
            className={
              image.startsWith("/work/screens/") ? "entry-screen" : undefined
            }
            onError={() => setFailed((previous) => [...previous, image])}
            alt=""
            fill
            sizes="(max-width: 700px) 94vw, (max-width: 1200px) 46vw, 600px"
          />
        ) : (
          <span className="entry-letter" aria-hidden="true">
            {project.title
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part[0])
              .join("")}
          </span>
        )}
      </div>
      <div className="entry-body">
        <div className="entry-meta inner-meta">
          <span>{project.tags[0] || "Projeto digital"}</span>
          <span>{year}</span>
        </div>
        <div className="entry-heading">
          <h2 className="entry-name">{project.title}</h2>
          <span className="entry-arrow">
            <ArrowUpRight size={19} aria-hidden="true" />
          </span>
        </div>
        <p className="entry-desc">{project.shortDescription}</p>
        {project.stack.length > 0 && (
          <ul className="entry-stack" aria-label="Tecnologias">
            {project.stack.slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
