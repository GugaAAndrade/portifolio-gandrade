import type { AdminLead, AdminProject } from "@/lib/admin/types";

export async function adminFetch<T>(
  url: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method,
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Sem conexão. Confira a internet e tente de novo.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null)
    throw new Error(data?.error ?? "Algo falhou. Recarregue a página.");
  return data as T;
}

export const projectsQuery = {
  queryKey: ["admin-projects"],
  queryFn: () => adminFetch<AdminProject[]>("/api/admin/projects"),
};

export const leadsQuery = {
  queryKey: ["admin-leads"],
  queryFn: () => adminFetch<AdminLead[]>("/api/admin/leads"),
};

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function splitList(text: string) {
  return [
    ...new Set(
      text
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean),
    ),
  ];
}

export function formatDate(ms?: number) {
  return ms
    ? new Date(ms).toLocaleString("pt-BR", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "";
}

/**
 * Imagem enviada pelo admin. Não passa pelo otimizador do Next, que guardaria
 * uma cópia pública até das imagens de projetos ocultos.
 */
export function isUploaded(src: string) {
  return src.startsWith("/api/") || src.startsWith("http");
}
