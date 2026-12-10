"use client";

import { ChevronDown, Search, X } from "lucide-react";
import * as React from "react";

import { ProjectCard } from "@/components/projects/project-card";
import type { Project } from "@/types/project";

function normalizeToken(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function buildTagFacets(projects: Project[]) {
  const map = new Map<string, { label: string; count: number }>();

  for (const project of projects) {
    for (const tag of project.tags) {
      const key = normalizeToken(tag);
      const current = map.get(key);
      if (current) {
        current.count += 1;
      } else {
        map.set(key, { label: tag, count: 1 });
      }
    }
  }

  return Array.from(map.entries())
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const tags = React.useMemo(() => buildTagFacets(projects), [projects]);
  const [query, setQuery] = React.useState("");
  const [activeTag, setActiveTag] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = normalizeToken(query);
    return projects.filter((project) => {
      const byTag =
        !activeTag ||
        project.tags.some((tag) => normalizeToken(tag) === activeTag);
      const byQuery =
        !q ||
        normalizeToken(project.title).includes(q) ||
        normalizeToken(project.shortDescription).includes(q) ||
        project.tags.some((tag) => normalizeToken(tag).includes(q)) ||
        project.stack.some((stack) => normalizeToken(stack).includes(q));
      return byTag && byQuery;
    });
  }, [projects, query, activeTag]);

  const hasFilters = Boolean(activeTag || query.trim());
  const visibleTags = tags.slice(0, 4);
  const otherTags = tags.slice(4);
  function clearFilters() {
    setQuery("");
    setActiveTag(null);
  }

  return (
    <section className="archive" aria-label="Catálogo de projetos">
      <div className="archive-tools">
        <label className="archive-search">
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Buscar projetos por nome, tecnologia ou categoria"
            placeholder="Buscar por nome ou tecnologia"
          />
        </label>
        {tags.length > 0 && (
          <div
            className="archive-filters"
            role="group"
            aria-label="Filtrar por categoria"
          >
            <button
              type="button"
              aria-pressed={!activeTag}
              onClick={() => setActiveTag(null)}
            >
              Todos <small>{projects.length}</small>
            </button>
            {visibleTags.map((tag) => (
              <button
                key={tag.key}
                type="button"
                aria-pressed={activeTag === tag.key}
                onClick={() =>
                  setActiveTag((active) =>
                    active === tag.key ? null : tag.key,
                  )
                }
              >
                {tag.label} <small>{tag.count}</small>
              </button>
            ))}
            {otherTags.length > 0 && (
              <label className="archive-other">
                <select
                  aria-label="Outras categorias"
                  value={
                    otherTags.some((tag) => tag.key === activeTag)
                      ? (activeTag ?? "")
                      : ""
                  }
                  onChange={(event) => setActiveTag(event.target.value || null)}
                >
                  <option value="">Outras categorias</option>
                  {otherTags.map((tag) => (
                    <option value={tag.key} key={tag.key}>
                      {tag.label} ({tag.count})
                    </option>
                  ))}
                </select>
                <ChevronDown size={13} aria-hidden="true" />
              </label>
            )}
          </div>
        )}
      </div>
      <div className="archive-results">
        <p className="inner-meta" role="status">
          {filtered.length} {filtered.length === 1 ? "projeto" : "projetos"}
          {activeTag && (
            <> em {tags.find((tag) => tag.key === activeTag)?.label}</>
          )}
        </p>
        {hasFilters && (
          <button
            type="button"
            className="archive-clear"
            onClick={clearFilters}
          >
            Limpar filtros <X size={14} aria-hidden="true" />
          </button>
        )}
      </div>
      {filtered.length > 0 ? (
        <ul className="archive-list">
          {filtered.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="archive-empty">
          {hasFilters
            ? "Nenhum projeto por aqui com essa busca."
            : "Ainda não há projetos publicados."}
        </p>
      )}
    </section>
  );
}
