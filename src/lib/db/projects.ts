import "server-only";

import { cache } from "react";
import { isValidProjectDoc } from "@/lib/admin/filters";
import {
  codeProjects,
  portfolioProjects,
  privateRepos,
  retiredImageHost,
  retiredSlugs,
  seedProjects,
} from "@/lib/data/seed";
import { adminDb } from "@/lib/firebase/admin";
import type { Project } from "@/types/project";

function isAvailable(url: unknown): url is string {
  return (
    typeof url === "string" && url !== "" && !url.includes(retiredImageHost)
  );
}

/**
 * Os textos revisados ficam no código. Eles valem até o projeto ser salvo no
 * admin, que grava `updatedAt`; daí em diante vale o que está no banco.
 */
export function withRevisedTexts(
  data: Record<string, unknown>,
): Record<string, unknown> {
  const bundled = portfolioProjects.find(
    (project) => project.slug === data.slug,
  );
  if (!bundled || typeof data.updatedAt === "number") return data;
  const { title, shortDescription, fullDescription, tags, stack } = bundled;
  return { ...data, title, shortDescription, fullDescription, tags, stack };
}

function mapDoc(id: string, doc: Record<string, unknown>): Project {
  const data = withRevisedTexts(doc);
  const bundled = portfolioProjects.find(
    (project) => project.slug === data.slug,
  );
  const coverImage = isAvailable(data.coverImage)
    ? data.coverImage
    : bundled?.coverImage;
  const galleryImages = Array.isArray(data.galleryImages)
    ? data.galleryImages.filter(isAvailable)
    : [];
  return {
    id,
    title: String(data.title ?? ""),
    slug: String(data.slug ?? ""),
    shortDescription: String(data.shortDescription ?? ""),
    fullDescription: String(data.fullDescription ?? ""),
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    stack: Array.isArray(data.stack) ? (data.stack as string[]) : [],
    coverImage: coverImage ?? null,
    fallbackCoverImage: bundled?.coverImage,
    galleryImages: [
      ...new Set([...galleryImages, ...(bundled?.galleryImages ?? [])]),
    ],
    repoUrl:
      typeof data.repoUrl === "string" &&
      !privateRepos.includes(data.repoUrl.replace(/\/$/, ""))
        ? data.repoUrl
        : null,
    liveUrl: (data.liveUrl as string | null | undefined) ?? null,
    featured: Boolean(data.featured),
    createdAt: typeof data.createdAt === "number" ? data.createdAt : Date.now(),
  };
}

/**
 * Projetos ocultos moram em outra coleção. O site só usa os slugs dela, para
 * esconder também a versão que existe no código.
 */
export const hiddenCollection = "hiddenProjects";

const localProjects = [...portfolioProjects, ...seedProjects];
let published: Project[] | null = null;
let hiddenSlugs: string[] = [];
let reading: Promise<Project[] | null> | undefined;

async function readPublished(): Promise<Project[] | null> {
  const db = adminDb();
  if (!db) return null;

  // Share the pending read so a disconnected database cannot accumulate retries.
  reading ??= Promise.all([
    db.collection("projects").orderBy("createdAt", "desc").get(),
    db.collection(hiddenCollection).select("slug").get(),
  ])
    .then(([snapshot, hidden]) => {
      hiddenSlugs = hidden.docs.map((doc) => String(doc.get("slug")));
      published = snapshot.docs
        .filter((doc) => isValidProjectDoc(doc.data()))
        .map((doc) => mapDoc(doc.id, doc.data()));
      return published;
    })
    .catch(() => published)
    .finally(() => {
      reading = undefined;
    });

  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      reading,
      new Promise<Project[] | null>((resolve) => {
        timeout = setTimeout(() => resolve(published), 2500);
      }),
    ]);
  } finally {
    clearTimeout(timeout);
  }
}

export const getProjects = cache(async (): Promise<Project[]> => {
  const records = await readPublished();
  const bySlug = new Map(
    [...seedProjects, ...codeProjects].map((project) => [
      project.slug,
      project,
    ]),
  );
  for (const project of records ?? localProjects)
    if (!retiredSlugs.includes(project.slug)) bySlug.set(project.slug, project);
  for (const slug of hiddenSlugs) bySlug.delete(slug);
  return [...bySlug.values()].sort((a, b) => b.createdAt - a.createdAt);
});

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return (await getProjects()).find((project) => project.slug === slug) ?? null;
}
