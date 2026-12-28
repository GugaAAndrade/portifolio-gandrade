import { NextResponse } from "next/server";

import { fail, withAdmin } from "@/lib/admin/route";
import { imageType, maxImageBytes, saveImage } from "@/lib/db/images";

export async function POST(req: Request) {
  return withAdmin(async (db) => {
    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    if (!(file instanceof File)) return fail("Escolha uma imagem.", 400);
    if (file.size > maxImageBytes)
      return fail("A imagem ficou grande demais para guardar.", 413);

    const data = Buffer.from(await file.arrayBuffer());
    const type = imageType(data);
    if (!type) return fail("Esse arquivo não é uma imagem válida.", 400);
    return NextResponse.json({ url: await saveImage(db, data, type) });
  });
}
