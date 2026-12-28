"use client";

const maxSide = 1920;
const maxBytes = 900_000;

function encode(canvas: HTMLCanvasElement, quality: number) {
  const toBlob = (type: string) =>
    new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, quality),
    );
  // Navegador sem WebP devolve PNG, que é pesado: nesse caso vai em JPEG.
  return toBlob("image/webp").then((blob) =>
    blob?.type === "image/webp" ? blob : toBlob("image/jpeg"),
  );
}

/** Reduz a imagem no navegador até caber no banco. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw new Error(`Não consegui abrir “${file.name}”.`);

  let scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  let quality = 0.86;
  try {
    for (let attempt = 0; attempt < 8; attempt++) {
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext("2d");
      if (!context) break;
      // Fundo branco para transparência não virar preto em JPEG.
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await encode(canvas, quality);
      if (blob && blob.size <= maxBytes) return blob;
      if (quality > 0.7) quality -= 0.08;
      else scale *= 0.8;
    }
  } finally {
    bitmap.close();
  }
  throw new Error(`Não consegui reduzir “${file.name}” o suficiente.`);
}

export async function uploadImage(file: File) {
  const form = new FormData();
  form.append("file", await shrink(file), "imagem");

  const res = await fetch("/api/admin/uploads", { method: "POST", body: form });
  const data = (await res.json().catch(() => null)) as {
    url?: string;
    error?: string;
  } | null;
  if (!res.ok || !data?.url)
    throw new Error(data?.error ?? "A imagem não foi enviada. Tente de novo.");
  return data.url;
}
