"use client";

import { useQuery } from "@tanstack/react-query";
import { ExternalLink, EyeOff, Pencil, Plus, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { LoadState, PageHeader } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isUploaded, projectsQuery } from "@/lib/admin/client";

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function ProjectsAdmin() {
  const query = useQuery(projectsQuery);
  const [search, setSearch] = React.useState("");
  const projects = query.data ?? [];
  const found = projects.filter((project) =>
    plain(
      [project.title, project.slug, ...project.tags, ...project.stack].join(
        " ",
      ),
    ).includes(plain(search.trim())),
  );

  return (
    <>
      <PageHeader
        title="Projetos"
        text="Do mais novo para o mais antigo. Os marcados como Oculto só aparecem aqui."
      >
        <Button asChild>
          <Link href="/admin/projects/novo">
            <Plus aria-hidden="true" /> Novo projeto
          </Link>
        </Button>
      </PageHeader>

      <div className="mt-8 mb-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <label className="relative w-full sm:max-w-sm">
          <span className="sr-only">Buscar projeto</span>
          <Search
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome ou tecnologia"
            className="pl-9"
          />
        </label>
        {query.data ? (
          <p className="text-muted-foreground text-sm" role="status">
            {found.length === 1 ? "1 projeto" : `${found.length} projetos`}
          </p>
        ) : null}
      </div>

      <LoadState query={query} />

      {query.data && !found.length ? (
        <p className="text-muted-foreground py-10">
          {search
            ? `Nenhum projeto com “${search}”.`
            : "Nenhum projeto ainda. Crie o primeiro."}
        </p>
      ) : null}

      <ul className="divide-border/70 divide-y">
        {found.map((project) => (
          <li
            key={project.slug}
            className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 py-4 sm:grid-cols-[128px_minmax(0,1fr)_auto] sm:gap-x-5"
          >
            {project.screen ? (
              <Image
                src={project.screen}
                alt=""
                unoptimized={isUploaded(project.screen)}
                width={256}
                height={164}
                className="aspect-[1280/820] w-full rounded-lg object-cover"
              />
            ) : (
              <span className="bg-muted text-muted-foreground grid aspect-[1280/820] w-full place-items-center rounded-lg text-xs">
                sem imagem
              </span>
            )}
            <div className="min-w-0">
              <h2 className="font-semibold tracking-tight">
                <Link
                  href={`/admin/projects/${project.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {project.title}
                </Link>{" "}
                <span className="text-muted-foreground font-normal tabular-nums">
                  {new Date(project.createdAt).getUTCFullYear()}
                </span>
                {project.hidden ? (
                  <Badge variant="muted" className="ml-2 gap-1.5">
                    <EyeOff className="size-3.5" aria-hidden="true" /> Oculto
                  </Badge>
                ) : null}
              </h2>
              <p className="text-muted-foreground mt-1 line-clamp-2 max-w-[62ch] text-sm">
                {project.shortDescription}
              </p>
              {project.lostImages ? (
                <p className="admin-warn mt-1">
                  {project.lostImages === 1
                    ? "1 imagem antiga se perdeu"
                    : `${project.lostImages} imagens antigas se perderam`}
                </p>
              ) : null}
            </div>
            <div className="col-start-2 flex gap-2 sm:col-start-3">
              <Button asChild variant="outline" size="sm">
                <Link
                  href={`/admin/projects/${project.slug}`}
                  aria-label={`Editar ${project.title}`}
                >
                  <Pencil aria-hidden="true" /> Editar
                </Link>
              </Button>
              {project.hidden ? null : (
                <Button asChild variant="ghost" size="sm">
                  <a
                    href={`/projects/${project.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ver ${project.title} no site`}
                  >
                    <ExternalLink aria-hidden="true" /> Ver
                  </a>
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
