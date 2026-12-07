import type { JSX } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { useState } from "react";
import { env } from "../config/env";
import { profile } from "../lib/profile";
import { paginate } from "../lib/paginate";

export function Projects(): JSX.Element {
  const [page, setPage] = useState(1);

  const { items, page: currentPage, totalPages } = paginate(profile.projects, page, env.pageSize);

  return (
    <div className="h-full flex flex-col items-end justify-between gap-8">
      <div className="w-full flex flex-wrap justify-center gap-6">
        {items.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            name={project.name}
            content={project.summary}
            stack={project.stack}
          />
        ))}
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
