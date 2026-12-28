import "server-only";

import { cache } from "react";

import type { LiveProject } from "@/lib/data/profile";
import { getProjects } from "@/lib/db/projects";
import { adminDb } from "@/lib/firebase/admin";
import {
  defaultLiveChoices,
  type LiveChoice,
  liveChoicesSchema,
  resolveLiveProjects,
} from "@/lib/home/live-projects";

function liveDoc() {
  return adminDb()?.collection("settings").doc("liveProjects") ?? null;
}

let saved: LiveChoice[] | null = null;

/** Escolha salva no admin, ou null se ainda não houver uma. */
export async function readLiveChoices(): Promise<LiveChoice[] | null> {
  const doc = liveDoc();
  if (!doc) return null;
  const parsed = liveChoicesSchema.safeParse((await doc.get()).get("items"));
  saved = parsed.success ? parsed.data : null;
  return saved;
}

export async function saveLiveChoices(items: LiveChoice[]) {
  const doc = liveDoc();
  if (!doc) throw new Error("Firestore não configurado");
  await doc.set({ items, updatedAt: Date.now() });
  saved = items;
}

/** Projetos no ar da home. Se o banco falhar ou demorar, usa a última lista conhecida. */
export const getLiveProjects = cache(async (): Promise<LiveProject[]> => {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const [projects, choices] = await Promise.all([
    getProjects(),
    Promise.race([
      readLiveChoices().catch(() => saved),
      new Promise<LiveChoice[] | null>((resolve) => {
        timeout = setTimeout(() => resolve(saved), 2500);
      }),
    ]).finally(() => clearTimeout(timeout)),
  ]);
  const chosen = resolveLiveProjects(choices ?? defaultLiveChoices, projects);
  return chosen.length
    ? chosen
    : resolveLiveProjects(defaultLiveChoices, projects);
});
