import { NextResponse } from "next/server";
import { z } from "zod";

import { fail, withAdmin } from "@/lib/admin/route";

type Context = { params: Promise<{ id: string }> };

const stateSchema = z
  .object({ read: z.boolean().optional(), archived: z.boolean().optional() })
  .refine((state) => Object.keys(state).length > 0);

export async function PATCH(req: Request, { params }: Context) {
  return withAdmin(async (db) => {
    const { id } = await params;
    const parsed = stateSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return fail("Dados inválidos", 400);

    const ref = db.collection("leads").doc(id);
    if (!(await ref.get()).exists)
      return fail("Esta mensagem não existe mais.", 404);
    await ref.update(parsed.data);
    return NextResponse.json({ ok: true });
  });
}

export async function DELETE(_req: Request, { params }: Context) {
  return withAdmin(async (db) => {
    const { id } = await params;
    await db.collection("leads").doc(id).delete();
    return NextResponse.json({ ok: true });
  });
}
