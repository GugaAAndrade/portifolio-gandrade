"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Loader2, Plus, X } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { LoadState, PageHeader } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import {
  type LiveChoice,
  liveChoicesSchema,
  type LiveOption,
  maxLiveProjects,
} from "@/lib/home/live-projects";

type LiveData = { options: LiveOption[]; items: LiveChoice[] };

const queryKey = ["admin-live-projects"];

export function LiveProjectsAdmin() {
  const qc = useQueryClient();
  const [draft, setDraft] = React.useState<LiveChoice[] | null>(null);
  const [problem, setProblem] = React.useState("");

  const query = useQuery<LiveData>({
    queryKey,
    queryFn: () => adminFetch<LiveData>("/api/admin/live-projects"),
  });

  const save = useMutation({
    mutationFn: (items: LiveChoice[]) =>
      adminFetch<{ items: LiveChoice[] }>(
        "/api/admin/live-projects",
        "PUT",
        items,
      ),
    onSuccess: ({ items }) => {
      qc.setQueryData<LiveData>(queryKey, (old) => old && { ...old, items });
      setDraft(null);
    },
  });

  const options = query.data?.options ?? [];
  const items = draft ?? query.data?.items ?? [];
  const others = options.filter(
    (option) => !items.some((item) => item.slug === option.slug),
  );

  const change = (next: LiveChoice[]) => {
    setDraft(next);
    setProblem("");
    save.reset();
  };

  const edit = (slug: string, patch: Partial<LiveChoice>) =>
    change(
      items.map((item) => (item.slug === slug ? { ...item, ...patch } : item)),
    );

  const move = (index: number, step: number) => {
    const next = [...items];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    change(next);
  };

  const submit = () => {
    const parsed = liveChoicesSchema.safeParse(items);
    if (parsed.success) return save.mutate(parsed.data);
    const issue = parsed.error.issues[0];
    const slug = items[Number(issue.path[0])]?.slug;
    const title = options.find((option) => option.slug === slug)?.title;
    setProblem(title ? `${title}: ${issue.message}` : issue.message);
  };

  const error = problem || save.error?.message;

  return (
    <div>
      <PageHeader
        title="Projetos no ar"
        text="A seção escura da home. O primeiro vira o destaque grande, e quatro ou sete projetos fecham a grade certinho."
      />

      <LoadState query={query} />

      <ol className="mt-8 grid gap-3">
        {items.map((item, index) => {
          const option = options.find((o) => o.slug === item.slug);
          if (!option) return null;
          return (
            <li
              key={item.slug}
              className="border-border/70 bg-card grid gap-4 rounded-2xl border p-4 sm:grid-cols-[152px_minmax(0,1fr)_auto]"
            >
              <Image
                src={option.screen}
                alt=""
                width={304}
                height={195}
                className="w-full rounded-lg sm:w-[152px]"
              />
              <div className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2 font-semibold tracking-tight">
                  {index + 1}. {option.title}
                  {index === 0 ? <Badge variant="muted">Destaque</Badge> : null}
                </div>
                <label className="block space-y-1 text-sm">
                  <span className="text-muted-foreground">
                    Endereço do site
                  </span>
                  <Input
                    type="url"
                    value={item.url}
                    placeholder="https://"
                    onChange={(e) => edit(item.slug, { url: e.target.value })}
                  />
                </label>
                <label className="block space-y-1 text-sm">
                  <span className="text-muted-foreground">
                    Aviso (opcional)
                  </span>
                  <Input
                    value={item.note}
                    maxLength={140}
                    onChange={(e) => edit(item.slug, { note: e.target.value })}
                  />
                </label>
              </div>
              <div className="flex gap-2 sm:flex-col">
                <Button
                  variant="outline"
                  size="sm"
                  aria-label={`Subir ${option.title}`}
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                >
                  <ArrowUp className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  aria-label={`Descer ${option.title}`}
                  disabled={index === items.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <ArrowDown className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  aria-label={`Tirar ${option.title}`}
                  onClick={() =>
                    change(items.filter((other) => other.slug !== item.slug))
                  }
                >
                  <X className="size-4" />
                </Button>
              </div>
            </li>
          );
        })}
      </ol>

      {others.length ? (
        <>
          <h2 className="mt-10 text-lg font-semibold tracking-tight">
            Fora da seção
          </h2>
          <ul className="divide-border/60 border-border/70 bg-card mt-3 divide-y rounded-2xl border">
            {others.map((option) => (
              <li
                key={option.slug}
                className="flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="font-semibold tracking-tight">{option.title}</p>
                  <p className="text-muted-foreground truncate text-sm">
                    {option.url || "Sem endereço cadastrado"}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={items.length >= maxLiveProjects}
                  onClick={() =>
                    change([
                      ...items,
                      { slug: option.slug, url: option.url, note: option.note },
                    ])
                  }
                >
                  <Plus className="mr-2 size-4" />
                  Adicionar
                </Button>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <div className="border-border bg-background sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-20 -mx-4 mt-8 flex items-center justify-between gap-4 border-t px-4 py-3 md:bottom-0 md:mx-0 md:px-0">
        <p className="text-muted-foreground text-sm" role="status">
          {error ? (
            <span className="admin-error">{error}</span>
          ) : save.isSuccess ? (
            "Salvo. A home já usa essa lista."
          ) : draft ? (
            "Alterações ainda não salvas."
          ) : null}
        </p>
        <Button onClick={submit} disabled={!draft || save.isPending}>
          {save.isPending ? <Loader2 className="animate-spin" /> : null}
          {save.isPending ? "Salvando…" : "Salvar"}
        </Button>
      </div>
    </div>
  );
}
