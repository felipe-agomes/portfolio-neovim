import type { JSX } from "react";
import { useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { env } from "../config/env";
import { profile } from "../lib/profile";
import { paginate } from "../lib/paginate";
import type { ProjectKind } from "../types/profile";

type Filter = "all" | ProjectKind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "todos" },
  { id: "work", label: "trabalho" },
  { id: "personal", label: "pessoal" },
  { id: "open_source", label: "open source" },
];

export function Projects(): JSX.Element {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all" ? profile.projects : profile.projects.filter((item) => item.kind === filter);

  const { items, page: currentPage, totalPages } = paginate(visible, page, env.pageSize);

  const handleFilterChange = (next: Filter): void => {
    setFilter(next);
    setPage(1);
  };

  return (
    <div className="h-full flex flex-col items-end justify-between gap-8">
      <div className="w-full flex flex-col gap-6">
        <div className="flex flex-wrap justify-center gap-2 text-xs">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleFilterChange(item.id)}
              className={`px-3 py-1 border rounded transition-colors ${
                filter === item.id ? "border-accent text-accent" : "border-overlay hover:bg-overlay"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          data-testid="project-grid"
          className="mx-auto grid w-full max-w-[984px] grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <button
          type="button"
          aria-label="Página anterior"
          onClick={() => setPage((p) => p - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border border-overlay rounded hover:bg-overlay disabled:opacity-30 transition-colors"
        >
          ←
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            aria-label={`Página ${p}`}
            onClick={() => setPage(p)}
            className={`px-3 py-1 border rounded transition-colors ${
              p === currentPage ? "border-accent text-accent" : "border-overlay hover:bg-overlay"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          aria-label="Próxima página"
          onClick={() => setPage((p) => p + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border border-overlay rounded hover:bg-overlay disabled:opacity-30 transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
}
