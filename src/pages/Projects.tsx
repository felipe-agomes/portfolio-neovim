import type { JSX } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { useState } from "react";
import { env } from "../config/env";
import { projects } from "../data/projects";

export function Projects(): JSX.Element {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(projects.length / env.pageSize);
  const start = (page - 1) * env.pageSize;
  const paginated = projects.slice(start, start + env.pageSize);

  return (
    <div className="h-full flex flex-col items-end justify-between gap-8">
      <div className="w-full flex flex-wrap justify-center gap-6">
        {paginated.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            name={project.name}
            src={project.src}
            content={project.resume}
          />
        ))}
      </div>

      <div className="flex items-center gap-2 text-sm">
        <button
          type="button"
          aria-label="Página anterior"
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1}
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
              p === page ? "border-accent text-accent" : "border-overlay hover:bg-overlay"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          aria-label="Próxima página"
          onClick={() => setPage((p) => p + 1)}
          disabled={page === totalPages}
          className="px-3 py-1 border border-overlay rounded hover:bg-overlay disabled:opacity-30 transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
}
