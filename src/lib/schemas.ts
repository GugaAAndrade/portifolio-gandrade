import { z } from "zod";

const link = z
  .string()
  .trim()
  .url("Use o endereço completo, com https://")
  .regex(/^https?:\/\//i, "O endereço precisa começar com https://")
  .nullish();

// Fora do próprio site, o Next só carrega imagens do Supabase.
const image = z
  .string()
  .regex(
    /^(\/(?!\/)|https:\/\/[a-z0-9-]+\.supabase\.co\/)/i,
    "Esta imagem não pode ser usada no site",
  );

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Escreva o nome do projeto"),
  slug: z
    .string()
    .min(2, "Escreva o endereço da página")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use só letras minúsculas, números e hífen",
    ),
  shortDescription: z.string().trim().min(10, "Escreva ao menos 10 letras"),
  fullDescription: z.string().trim().min(40, "Escreva ao menos 40 letras"),
  tags: z.array(z.string().min(1)),
  stack: z.array(z.string().min(1)),
  coverImage: image.nullish(),
  galleryImages: z.array(image),
  repoUrl: link,
  liveUrl: link,
  featured: z.boolean(),
  hidden: z.boolean(),
  createdAt: z.number().int().nonnegative(),
});

export const leadSchema = z.object({
  name: z.string().min(2, "Informe seu nome"),
  email: z.string().email("E-mail inválido"),
  message: z.string().min(10, "Conte um pouco mais sobre seu projeto"),
});

export type ProjectInput = z.infer<typeof projectSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
