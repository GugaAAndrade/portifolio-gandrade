import { getAdminSession } from "@/lib/auth/admin-session";
import { isPublicImage } from "@/lib/db/images";
import { adminDb } from "@/lib/firebase/admin";

const notFound = () =>
  new Response("Imagem não encontrada", {
    status: 404,
    headers: { "cache-control": "no-store" },
  });

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const db = adminDb();
  if (!db || !/^[A-Za-z0-9]+$/.test(id)) return notFound();

  const open = await isPublicImage(db, `/api/images/${id}`);
  if (!open && !(await getAdminSession())) return notFound();

  const image = await db.collection("images").doc(id).get();
  if (!image.exists) return notFound();
  return new Response(new Uint8Array(image.get("data") as Buffer), {
    headers: {
      "content-type": String(image.get("type")),
      "x-content-type-options": "nosniff",
      // Prazo curto: se o projeto for ocultado, a imagem logo deixa de abrir.
      "cache-control": open
        ? "public, max-age=300, s-maxage=3600"
        : "private, no-store",
    },
  });
}
