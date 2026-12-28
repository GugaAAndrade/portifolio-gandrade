"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { LoadState, PageHeader } from "@/components/admin/admin-ui";
import { Button } from "@/components/ui/button";
import {
  adminFetch,
  formatDate,
  leadsQuery,
  projectsQuery,
} from "@/lib/admin/client";
import type { AdminProject } from "@/lib/admin/types";
import type { LiveChoice, LiveOption } from "@/lib/home/live-projects";

function pendings(projects: AdminProject[]) {
  return projects.flatMap((project) => {
    if (project.hidden) return [];
    const missing = [
      !project.screen && "sem imagem",
      project.lostImages > 0 &&
        (project.lostImages === 1
          ? "1 imagem perdida"
          : `${project.lostImages} imagens perdidas`),
      !project.stack.length && "sem tecnologias",
    ].filter(Boolean);
    return missing.length ? [{ project, text: missing.join(", ") }] : [];
  });
}

function SectionTitle({
  title,
  href,
  link,
}: {
  title: string;
  href: string;
  link: string;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <Link
        href={href}
        className="text-primary inline-flex min-h-8 items-center gap-1.5 text-sm underline-offset-4 hover:underline"
      >
        {link} <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

export function DashboardAdmin() {
  const projects = useQuery(projectsQuery);
  const leads = useQuery(leadsQuery);
  const live = useQuery({
    queryKey: ["admin-live-projects"],
    queryFn: () =>
      adminFetch<{ options: LiveOption[]; items: LiveChoice[] }>(
        "/api/admin/live-projects",
      ),
  });

  const fresh = (leads.data ?? []).filter(
    (lead) => !lead.read && !lead.archived,
  );
  const todo = pendings(projects.data ?? []);
  const summary = leads.data
    ? fresh.length === 0
      ? "Nenhuma mensagem nova."
      : fresh.length === 1
        ? "Você tem 1 mensagem nova."
        : `Você tem ${fresh.length} mensagens novas.`
    : undefined;

  return (
    <>
      <PageHeader title="Início" text={summary}>
        <Button asChild>
          <Link href="/admin/projects/novo">
            <Plus aria-hidden="true" /> Novo projeto
          </Link>
        </Button>
      </PageHeader>

      <section className="mt-10">
        <SectionTitle title="Mensagens" href="/admin/leads" link="Ver todas" />
        <LoadState query={leads} />
        {leads.data ? (
          leads.data.length ? (
            <ul className="divide-border/70 border-border/70 divide-y border-y">
              {(fresh.length ? fresh : leads.data).slice(0, 3).map((lead) => (
                <li key={lead.id}>
                  <Link
                    href={`/admin/leads?m=${lead.id}`}
                    className="hover:bg-accent/40 grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:px-3"
                  >
                    <span className="truncate font-medium">{lead.name}</span>
                    <span className="text-muted-foreground line-clamp-2 sm:line-clamp-1">
                      {lead.message}
                    </span>
                    <span className="text-muted-foreground text-sm tabular-nums">
                      {formatDate(lead.createdAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              Quando alguém escrever pelo formulário do site, aparece aqui.
            </p>
          )
        ) : null}
      </section>

      <section className="mt-12">
        <SectionTitle
          title="No ar na home"
          href="/admin/no-ar"
          link="Trocar projetos"
        />
        <LoadState query={live} />
        <ol className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {(live.data?.items ?? []).map((item) => {
            const option = live.data?.options.find((o) => o.slug === item.slug);
            return option ? (
              <li key={item.slug} className="min-w-0">
                <a href={item.url} target="_blank" rel="noreferrer">
                  <Image
                    src={option.screen}
                    alt=""
                    width={480}
                    height={308}
                    className="aspect-[1280/820] w-full rounded-lg object-cover"
                  />
                  <span className="mt-2 block truncate font-medium">
                    {option.title}
                  </span>
                </a>
              </li>
            ) : null;
          })}
        </ol>
      </section>

      <section className="mt-12">
        <SectionTitle
          title={todo.length ? "Projetos para arrumar" : "Projetos"}
          href="/admin/projects"
          link={projects.data ? `Ver os ${projects.data.length}` : "Ver todos"}
        />
        <LoadState query={projects} />
        {projects.data ? (
          todo.length ? (
            <ul className="divide-border/70 border-border/70 divide-y border-y">
              {todo.map(({ project, text }) => (
                <li
                  key={project.slug}
                  className="flex items-center justify-between gap-4 py-3 sm:px-3"
                >
                  <p className="min-w-0">
                    <span className="font-medium">{project.title}</span>
                    <span className="text-muted-foreground block text-sm">
                      {text}
                    </span>
                  </p>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/projects/${project.slug}`}>
                      Arrumar
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              Todos têm imagem e tecnologias cadastradas.
            </p>
          )
        ) : null}
      </section>
    </>
  );
}
