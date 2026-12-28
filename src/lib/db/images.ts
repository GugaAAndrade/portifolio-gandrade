import "server-only";

import type { Firestore } from "firebase-admin/firestore";

import { hiddenCollection } from "@/lib/db/projects";

/** Um documento do Firestore guarda até 1 MB, contando os outros campos. */
export const maxImageBytes = 950_000;

const imagePath = /^\/api\/images\/([A-Za-z0-9]+)$/;

/** Confere o começo do arquivo, porque o tipo informado pode não ser o real. */
export function imageType(data: Buffer) {
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])))
    return "image/jpeg";
  if (
    data.toString("latin1", 0, 4) === "RIFF" &&
    data.toString("latin1", 8, 12) === "WEBP"
  )
    return "image/webp";
  return null;
}

export async function saveImage(db: Firestore, data: Buffer, type: string) {
  const ref = await db
    .collection("images")
    .add({ data, type, createdAt: Date.now() });
  return `/api/images/${ref.id}`;
}

/** Só é pública a imagem usada por um projeto que está visível no site. */
export async function isPublicImage(db: Firestore, url: string) {
  const projects = db.collection("projects");
  const found = await Promise.all([
    projects.where("coverImage", "==", url).limit(1).get(),
    projects.where("galleryImages", "array-contains", url).limit(1).get(),
  ]);
  return found.some((snapshot) => !snapshot.empty);
}

function imagesOf(project: Record<string, unknown> | undefined) {
  const gallery = Array.isArray(project?.galleryImages)
    ? project.galleryImages
    : [];
  return [project?.coverImage, ...gallery].filter(
    (url): url is string => typeof url === "string" && imagePath.test(url),
  );
}

/** Apaga do banco as imagens que o projeto deixou de usar. */
export async function dropUnusedImages(
  db: Firestore,
  before: Record<string, unknown> | undefined,
  after?: Record<string, unknown>,
) {
  const kept = imagesOf(after);
  const dropped = imagesOf(before).filter((url) => !kept.includes(url));
  await Promise.all(
    dropped.map(async (url) => {
      const used = await Promise.all(
        ["projects", hiddenCollection].flatMap((name) => [
          db.collection(name).where("coverImage", "==", url).limit(1).get(),
          db
            .collection(name)
            .where("galleryImages", "array-contains", url)
            .limit(1)
            .get(),
        ]),
      );
      if (used.every((snapshot) => snapshot.empty))
        await db.collection("images").doc(url.match(imagePath)![1]).delete();
    }),
  );
}
