import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { fail, withAdmin } from "@/lib/admin/route";
import { dropUnusedImages } from "@/lib/db/images";
import { hiddenCollection } from "@/lib/db/projects";
import { projectSchema } from "@/lib/schemas";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Context) {
  return withAdmin(async (db) => {
    const { id } = await params;
    const parsed = projectSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success)
      return fail(parsed.error.issues[0]?.message ?? "Dados inválidos", 400);

    const { hidden, ...project } = parsed.data;
    const visibleRef = db.collection("projects").doc(id);
    const hiddenRef = db.collection(hiddenCollection).doc(id);
    const saved = await db.runTransaction(async (transaction) => {
      const [inHidden, inVisible] = [
        await transaction.get(hiddenRef),
        await transaction.get(visibleRef),
      ];
      const current = inHidden.exists ? inHidden : inVisible;
      if (!current.exists) return null;
      // A página é encontrada pelo slug, então ele não muda depois de criado.
      const next = {
        ...current.data(),
        ...project,
        slug: current.get("slug"),
        updatedAt: Date.now(),
      };
      transaction.set(hidden ? hiddenRef : visibleRef, next);
      transaction.delete(hidden ? visibleRef : hiddenRef);
      return { before: current.data(), after: next };
    });
    if (!saved) return fail("Este projeto não existe mais.", 404);
    await dropUnusedImages(db, saved.before, saved.after);
    revalidatePath("/", "layout");
    return NextResponse.json({ id });
  });
}

export async function DELETE(_req: Request, { params }: Context) {
  return withAdmin(async (db) => {
    const { id } = await params;
    const refs = ["projects", hiddenCollection].map((name) =>
      db.collection(name).doc(id),
    );
    const docs = await Promise.all(refs.map((ref) => ref.get()));
    await Promise.all(refs.map((ref) => ref.delete()));
    await dropUnusedImages(db, docs.find((doc) => doc.exists)?.data());
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  });
}
