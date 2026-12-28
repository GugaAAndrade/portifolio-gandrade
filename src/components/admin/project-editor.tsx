"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ExternalLink,
  Loader2,
  Trash2,
  UploadCloud,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

import {
  ConfirmDialog,
  LoadState,
  PageHeader,
} from "@/components/admin/admin-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  adminFetch,
  isUploaded,
  projectsQuery,
  slugify,
  splitList,
} from "@/lib/admin/client";
import type { AdminProject } from "@/lib/admin/types";
import { projectSchema } from "@/lib/schemas";
import { uploadImage } from "@/lib/storage/upload";

const listHref = "/admin/projects";

function toForm(project?: AdminProject) {
  return {
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    shortDescription: project?.shortDescription ?? "",
    fullDescription: project?.fullDescription ?? "",
    tags: project?.tags.join(", ") ?? "",
    stack: project?.stack.join(", ") ?? "",
    liveUrl: project?.liveUrl ?? "",
    repoUrl: project?.repoUrl ?? "",
    // Meio-dia em UTC, para o dia não mudar com o fuso.
    date: new Date(project?.createdAt || Date.now()).toISOString().slice(0, 10),
    coverImage: project?.coverImage ?? null,
    galleryImages: project?.galleryImages ?? [],
    hidden: project?.hidden ?? false,
  };
}

type Form = ReturnType<typeof toForm>;

function toInput(form: Form, project?: AdminProject) {
  const { date, ...rest } = form;
  const sameDay = project && toForm(project).date === date;
  return {
    ...rest,
    tags: splitList(form.tags),
    stack: splitList(form.stack),
    liveUrl: form.liveUrl.trim() || null,
    repoUrl: form.repoUrl.trim() || null,
    featured: project?.featured ?? false,
    createdAt: sameDay ? project.createdAt : Date.parse(`${date}T12:00:00Z`),
  };
}

/** Abre um projeto pelo slug, ou um formulário vazio quando não há slug. */
export function ProjectEditor({ slug }: { slug?: string }) {
  const query = useQuery(projectsQuery);
  const project = query.data?.find((item) => item.slug === slug);

  if (!slug) return <EditorForm />;
  if (project) return <EditorForm key={project.slug} project={project} />;
  return (
    <>
      <BackLink />
      <LoadState query={query} />
      {query.data ? <p>Este projeto não existe mais.</p> : null}
    </>
  );
}

function BackLink() {
  return (
    <Link
      href={listHref}
      className="text-muted-foreground hover:text-foreground mb-4 inline-flex min-h-11 items-center gap-2 text-sm"
    >
      <ArrowLeft className="size-4" aria-hidden="true" /> Projetos
    </Link>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactElement<{
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
    id?: string;
  }>;
}) {
  const id = React.useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-[15px] font-medium">
        {label}
      </label>
      {React.cloneElement(children, {
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": hint || error ? `${id}-texto` : undefined,
      })}
      {hint || error ? (
        <p
          id={`${id}-texto`}
          className={
            error ? "admin-error mt-2" : "text-muted-foreground mt-2 text-sm"
          }
        >
          {error ?? hint}
        </p>
      ) : null}
    </div>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-border/70 grid gap-5 border-t py-8 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="grid gap-6">{children}</div>
    </section>
  );
}

function UploadButton({
  label,
  multiple,
  busy,
  onFiles,
}: {
  label: string;
  multiple?: boolean;
  busy: boolean;
  onFiles: (files: File[]) => void;
}) {
  return (
    <label className="border-border focus-within:ring-ring hover:bg-accent inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-semibold focus-within:ring-2 has-disabled:opacity-50">
      {busy ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <UploadCloud className="size-4" aria-hidden="true" />
      )}
      {busy ? "Enviando…" : label}
      <input
        type="file"
        accept="image/*"
        multiple={multiple}
        className="sr-only"
        disabled={busy}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (files.length) onFiles(files);
        }}
      />
    </label>
  );
}

function Thumb({ src, onRemove }: { src: string; onRemove: () => void }) {
  return (
    <div className="relative">
      <Image
        src={src}
        alt=""
        unoptimized={isUploaded(src)}
        width={320}
        height={205}
        className="aspect-[1280/820] w-full rounded-lg object-cover"
      />
      <Button
        type="button"
        variant="secondary"
        size="icon"
        className="absolute top-2 right-2"
        aria-label="Tirar imagem"
        onClick={onRemove}
      >
        <Trash2 aria-hidden="true" />
      </Button>
    </div>
  );
}

function EditorForm({ project }: { project?: AdminProject }) {
  const router = useRouter();
  const qc = useQueryClient();
  const [initial, setInitial] = React.useState(() => toForm(project));
  const [form, setForm] = React.useState(initial);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [imageError, setImageError] = React.useState("");
  const [busy, setBusy] = React.useState<"cover" | "gallery" | null>(null);
  const [removing, setRemoving] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);
  const dirty = JSON.stringify(form) !== JSON.stringify(initial);

  React.useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    // Os links do menu não recarregam a página, então o aviso acima não os cobre.
    const guard = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      if (!link || link.getAttribute("target") === "_blank") return;
      if (window.confirm("Sair sem salvar as alterações?")) return;
      event.preventDefault();
      event.stopPropagation();
    };
    document.addEventListener("click", guard, true);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", guard, true);
    };
  }, [dirty]);

  const save = useMutation({
    mutationFn: (input: ReturnType<typeof toInput>) =>
      adminFetch<{ id: string }>(
        project?.id
          ? `/api/admin/projects/${project.id}`
          : "/api/admin/projects",
        project?.id ? "PATCH" : "POST",
        input,
      ),
    onSuccess: async () => {
      setInitial(form);
      await qc.invalidateQueries({ queryKey: projectsQuery.queryKey });
      if (!project) router.replace(`${listHref}/${form.slug}`);
    },
  });

  const remove = useMutation({
    mutationFn: () =>
      adminFetch(`/api/admin/projects/${project?.id}`, "DELETE"),
    onSuccess: async () => {
      setForm(initial);
      router.push(listHref);
      await qc.invalidateQueries({ queryKey: projectsQuery.queryKey });
    },
  });

  const set = (patch: Partial<Form>) => {
    setForm((old) => ({ ...old, ...patch }));
    setErrors((old) => {
      const next = { ...old };
      for (const key of Object.keys(patch)) delete next[key];
      return next;
    });
    if (!save.isPending) save.reset();
  };

  const input = (
    key:
      | "title"
      | "slug"
      | "shortDescription"
      | "fullDescription"
      | "tags"
      | "stack"
      | "liveUrl"
      | "repoUrl"
      | "date",
  ) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      set({ [key]: e.target.value }),
  });

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = projectSchema.safeParse(toInput(form, project));
    if (parsed.success) return save.mutate(toInput(form, project));
    const found: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      found[key === "createdAt" ? "date" : key] ??=
        key === "createdAt" ? "Escolha uma data" : issue.message;
    }
    setErrors(found);
    requestAnimationFrame(() =>
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus(),
    );
  };

  const upload = async (target: "cover" | "gallery", files: File[]) => {
    setBusy(target);
    setImageError("");
    try {
      const urls = await Promise.all(files.map(uploadImage));
      if (target === "cover") set({ coverImage: urls[0] });
      else
        setForm((old) => ({
          ...old,
          galleryImages: [...old.galleryImages, ...urls],
        }));
    } catch (error) {
      setImageError((error as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const failed = Object.keys(errors).length > 0;
  const status = save.isPending
    ? "Salvando…"
    : save.error
      ? save.error.message
      : failed
        ? "Confira os campos marcados."
        : dirty
          ? "Alterações ainda não salvas."
          : save.isSuccess
            ? form.hidden
              ? "Salvo. Este projeto está oculto no site."
              : "Salvo. O site já mostra a versão nova."
            : "";

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      <BackLink />
      <PageHeader title={project?.title ?? "Novo projeto"}>
        {project && !project.hidden ? (
          <Button asChild variant="outline">
            <a
              href={`/projects/${project.slug}`}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink aria-hidden="true" /> Ver no site
            </a>
          </Button>
        ) : null}
      </PageHeader>

      <div className="mt-8">
        <Group title="Visibilidade">
          <label className="flex min-h-11 w-fit cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={form.hidden}
              onChange={(e) => set({ hidden: e.target.checked })}
              className="accent-primary mt-1 size-5 shrink-0"
            />
            <span>
              <span className="block text-[15px] font-medium">
                Ocultar do site
              </span>
              <span className="text-muted-foreground mt-1 block text-sm">
                O projeto fica guardado só aqui no admin.
              </span>
            </span>
          </label>
        </Group>

        <Group title="Textos">
          <Field label="Nome" error={errors.title}>
            <Input
              {...input("title")}
              onChange={(e) =>
                set(
                  // O endereço acompanha o nome até a pessoa mexer nele.
                  !project && form.slug === slugify(form.title)
                    ? { title: e.target.value, slug: slugify(e.target.value) }
                    : { title: e.target.value },
                )
              }
            />
          </Field>
          <Field
            label="Endereço da página"
            error={errors.slug}
            hint={
              project
                ? "Não muda depois de criado, para os links antigos continuarem funcionando."
                : `A página vai ficar em /projects/${form.slug || "nome-do-projeto"}`
            }
          >
            <Input {...input("slug")} readOnly={Boolean(project)} />
          </Field>
          <Field
            label="Resumo"
            error={errors.shortDescription}
            hint="Uma ou duas frases. Aparece na lista de projetos."
          >
            <Textarea {...input("shortDescription")} rows={3} />
          </Field>
          <Field
            label="Texto completo"
            error={errors.fullDescription}
            hint="Aparece na página do projeto. Deixe uma linha em branco entre os parágrafos."
          >
            <Textarea {...input("fullDescription")} rows={9} />
          </Field>
        </Group>

        <Group title="Detalhes">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              label="Categorias"
              error={errors.tags}
              hint="Separe por vírgula. Viram filtros na lista."
            >
              <Input {...input("tags")} placeholder="Sistemas, Futebol" />
            </Field>
            <Field
              label="Tecnologias"
              error={errors.stack}
              hint="Separe por vírgula."
            >
              <Input {...input("stack")} placeholder="Next.js, Firebase" />
            </Field>
            <Field
              label="Data"
              error={errors.date}
              hint="Define o ano e a ordem na lista."
            >
              <Input {...input("date")} type="date" />
            </Field>
          </div>
        </Group>

        <Group title="Links">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              label="Site"
              error={errors.liveUrl}
              hint="Deixe vazio se não estiver no ar."
            >
              <Input {...input("liveUrl")} type="url" placeholder="https://" />
            </Field>
            <Field
              label="Repositório"
              error={errors.repoUrl}
              hint="Só se for público."
            >
              <Input
                {...input("repoUrl")}
                type="url"
                placeholder="https://github.com/"
              />
            </Field>
          </div>
        </Group>

        <Group title="Imagens">
          {project?.lostImages ? (
            <p className="admin-warn">
              {project.lostImages === 1
                ? "1 imagem antiga se perdeu com o armazenamento anterior. O registro dela sai quando você salvar."
                : `${project.lostImages} imagens antigas se perderam com o armazenamento anterior. Os registros delas saem quando você salvar.`}
            </p>
          ) : null}
          <div>
            <h3 className="mb-3 text-[15px] font-medium">Capa</h3>
            {form.coverImage ? (
              <div className="max-w-xs">
                <Thumb
                  src={form.coverImage}
                  onRemove={() => set({ coverImage: null })}
                />
              </div>
            ) : (
              <UploadButton
                label="Enviar capa"
                busy={busy === "cover"}
                onFiles={(files) => upload("cover", files.slice(0, 1))}
              />
            )}
          </div>
          <div>
            <h3 className="mb-3 text-[15px] font-medium">Galeria</h3>
            {form.galleryImages.length ? (
              <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {form.galleryImages.map((src) => (
                  <Thumb
                    key={src}
                    src={src}
                    onRemove={() =>
                      set({
                        galleryImages: form.galleryImages.filter(
                          (other) => other !== src,
                        ),
                      })
                    }
                  />
                ))}
              </div>
            ) : null}
            <UploadButton
              label="Enviar imagens"
              multiple
              busy={busy === "gallery"}
              onFiles={(files) => upload("gallery", files)}
            />
          </div>
          {imageError || errors.coverImage || errors.galleryImages ? (
            <p role="alert" className="admin-error">
              {imageError || errors.coverImage || errors.galleryImages}
            </p>
          ) : null}
        </Group>

        {project?.id ? (
          <Group title="Remover">
            <div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setRemoving(true)}
              >
                <Trash2 aria-hidden="true" /> Remover projeto
              </Button>
            </div>
          </Group>
        ) : null}
      </div>

      <div className="border-border bg-background sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-20 -mx-4 flex items-center justify-between gap-4 border-t px-4 py-3 md:bottom-0 md:mx-0 md:px-0">
        <p
          role="status"
          className={
            save.error || failed
              ? "admin-error"
              : "text-muted-foreground text-sm"
          }
        >
          {status}
        </p>
        <Button
          type="submit"
          className="shrink-0"
          disabled={
            (!dirty && !project?.lostImages) || save.isPending || busy !== null
          }
        >
          {save.isPending ? <Loader2 className="animate-spin" /> : null}
          {project ? "Salvar" : "Criar projeto"}
        </Button>
      </div>

      <ConfirmDialog
        open={removing}
        title={`Remover ${project?.title}?`}
        text={
          project?.hasCodeVersion
            ? "Suas edições serão apagadas e o site volta a mostrar a versão original deste projeto. Não dá para desfazer."
            : "O projeto sai do site e o cadastro é apagado. Não dá para desfazer."
        }
        action="Remover"
        pending={remove.isPending}
        error={remove.error?.message}
        onConfirm={() => remove.mutate()}
        onClose={() => {
          setRemoving(false);
          remove.reset();
        }}
      />
    </form>
  );
}
