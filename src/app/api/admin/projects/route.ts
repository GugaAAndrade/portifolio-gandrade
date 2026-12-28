import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { isValidProjectDoc } from "@/lib/admin/filters";
import { fail, withAdmin } from "@/lib/admin/route";
import type { AdminProject } from "@/lib/admin/types";
import { caseStudies } from "@/lib/data/case-studies";
import {
  codeProjects,
  portfolioProjects,
  retiredImageHost,
  retiredSlugs,
} from "@/lib/data/seed";
import { hiddenCollection, withRevisedTexts } from "@/lib/db/projects";
import { projectSchema } from "@/lib/schemas";

const texts = (value: unknown) =>
  Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
const text = (value: unknown) => (typeof value === "string" ? value : "");
const isLost = (url: string) => url.includes(retiredImageHost);

function toAdminProject(
  id: string | null,
  data: Record<string, unknown>,
  hidden = false,
): AdminProject {
  const slug = text(data.slug);
  const cover = text(data.coverImage);
  const gallery = texts(data.galleryImages);
  const coverImage = cover && !isLost(cover) ? cover : null;
  return {
    id,
    title: text(data.title),
    slug,
    shortDescription: text(data.shortDescription),
    fullDescription: text(data.fullDescription),
    tags: texts(data.tags),
    stack: texts(data.stack),
    coverImage,
    galleryImages: gallery.filter((url) => !isLost(url)),
    repoUrl: text(data.repoUrl) || null,
    liveUrl: text(data.liveUrl) || null,
    featured: Boolean(data.featured),
    hidden,
    createdAt: typeof data.createdAt === "number" ? data.createdAt : 0,
    screen:
      caseStudies[slug]?.screen.src ??
      coverImage ??
      portfolioProjects.find((project) => project.slug === slug)?.coverImage ??
      null,
    lostImages: [cover, ...gallery].filter(isLost).length,
    hasCodeVersion: codeProjects.some((project) => project.slug === slug),
  };
}

export async function GET() {
  return withAdmin(async (db) => {
    const [visible, hidden] = await Promise.all([
      db.collection("projects").get(),
      db.collection(hiddenCollection).get(),
    ]);
    const saved = [
      ...hidden.docs.map((doc) => ({ doc, hidden: true })),
      ...visible.docs.map((doc) => ({ doc, hidden: false })),
    ]
      .filter(({ doc }) => isValidProjectDoc(doc.data()))
      .map(({ doc, hidden }) =>
        toAdminProject(doc.id, withRevisedTexts(doc.data()), hidden),
      )
      .filter((project) => !retiredSlugs.includes(project.slug));
    const fromCode = codeProjects
      .filter((project) => !saved.some((item) => item.slug === project.slug))
      .map((project) => toAdminProject(null, project));
    return NextResponse.json(
      [...saved, ...fromCode].sort((a, b) => b.createdAt - a.createdAt),
    );
  });
}

export async function POST(req: Request) {
  return withAdmin(async (db) => {
    const parsed = projectSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success)
      return fail(parsed.error.issues[0]?.message ?? "Dados inválidos", 400);

    const { hidden, ...project } = parsed.data;
    const same = await Promise.all(
      ["projects", hiddenCollection].map((name) =>
        db.collection(name).where("slug", "==", project.slug).limit(1).get(),
      ),
    );
    if (
      same.some((found) => !found.empty) ||
      retiredSlugs.includes(project.slug) ||
      project.slug === "novo"
    )
      return fail("Já existe um projeto com esse endereço de página.", 409);

    const ref = await db
      .collection(hidden ? hiddenCollection : "projects")
      .add({ ...project, updatedAt: Date.now() });
    revalidatePath("/", "layout");
    return NextResponse.json({ id: ref.id }, { status: 201 });
  });
}
