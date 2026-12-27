import "server-only";

import { cache } from "react";
import { isValidProjectDoc } from "@/lib/admin/filters";
import {
  codeProjects,
  portfolioProjects,
  retiredSlugs,
  seedProjects,
} from "@/lib/data/seed";
import { adminDb } from "@/lib/firebase/admin";
import type { Project } from "@/types/project";

function mapDoc(id: string, data: Record<string, unknown>): Project {
  const bundled = portfolioProjects.find(
    (project) => project.slug === data.slug,
  );
  const coverImage =
    typeof data.coverImage === "string" && data.coverImage
      ? data.coverImage
      : bundled?.coverImage;
  const galleryImages = Array.isArray(data.galleryImages)
    ? data.galleryImages.filter((url): url is string => typeof url === "string")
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
    repoUrl: (data.repoUrl as string | null | undefined) ?? null,
    liveUrl: (data.liveUrl as string | null | undefined) ?? null,
    featured: Boolean(data.featured),
    createdAt: typeof data.createdAt === "number" ? data.createdAt : Date.now(),
  };
}

const localProjects = [...portfolioProjects, ...seedProjects];
let published: Project[] | null = null;
let reading: Promise<Project[] | null> | undefined;

async function readPublished(): Promise<Project[] | null> {
  const db = adminDb();
  if (!db) return null;

  // Share the pending read so a disconnected database cannot accumulate retries.
  reading ??= db
    .collection("projects")
    .orderBy("createdAt", "desc")
    .get()
    .then((snapshot) => {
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
  return [...bySlug.values()].sort((a, b) => b.createdAt - a.createdAt);
});

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return (await getProjects()).find((project) => project.slug === slug) ?? null;
}
