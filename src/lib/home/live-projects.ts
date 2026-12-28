import { z } from "zod";

import { caseStudies } from "@/lib/data/case-studies";
import { type LiveProject, liveProjects } from "@/lib/data/profile";
import type { Project } from "@/types/project";

export const maxLiveProjects = 7;

const liveChoiceSchema = z.object({
  slug: z.string().min(1),
  url: z
    .string()
    .trim()
    .url("Informe o endereço completo, com https://")
    .regex(/^https?:\/\//i, "O endereço precisa começar com https://"),
  note: z.string().trim().max(140, "Aviso com até 140 letras"),
});

export const liveChoicesSchema = z
  .array(liveChoiceSchema)
  .min(1, "Escolha pelo menos um projeto")
  .max(maxLiveProjects, `Escolha até ${maxLiveProjects} projetos`)
  .refine(
    (items) => new Set(items.map((item) => item.slug)).size === items.length,
    "Há um projeto repetido",
  );

/** O que o admin guarda: a ordem da lista é a ordem na home. */
export type LiveChoice = z.infer<typeof liveChoiceSchema>;

export type LiveOption = LiveChoice & { title: string; screen: string };

export const defaultLiveChoices: LiveChoice[] = liveProjects.map((project) => ({
  slug: project.slug,
  url: project.url,
  note: project.note ?? "",
}));

function screenOf(project: Project) {
  return (
    liveProjects.find((item) => item.slug === project.slug)?.screen ??
    caseStudies[project.slug]?.screen.src ??
    project.coverImage ??
    ""
  );
}

/** Projetos que podem entrar na seção. Sem imagem de tela, não há o que mostrar. */
export function liveOptions(projects: Project[]): LiveOption[] {
  return projects
    .map((project) => {
      const known = liveProjects.find((item) => item.slug === project.slug);
      return {
        slug: project.slug,
        title: known?.title ?? project.title,
        url: known?.url ?? project.liveUrl ?? "",
        note: known?.note ?? "",
        screen: screenOf(project),
      };
    })
    .filter((option) => option.screen);
}

/** Junta a escolha do admin com textos e telas. Projeto que saiu do site é ignorado. */
export function resolveLiveProjects(
  choices: LiveChoice[],
  projects: Project[],
): LiveProject[] {
  return choices.flatMap((choice) => {
    const project = projects.find((item) => item.slug === choice.slug);
    const known = liveProjects.find((item) => item.slug === choice.slug);
    const screen = project && screenOf(project);
    if (!project || !screen) return [];
    const mobile = caseStudies[choice.slug]?.mobile;
    return {
      slug: choice.slug,
      title: known?.title ?? project.title,
      description: known?.description ?? project.shortDescription,
      domain: new URL(choice.url).hostname.replace(/^www\./, ""),
      url: choice.url,
      screen,
      mobile: known?.mobile ?? (mobile ? [mobile] : []),
      note: choice.note || undefined,
    };
  });
}
