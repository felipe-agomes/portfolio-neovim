import { ExternalLink, Github, Folder } from "lucide-react";
import { ProjectCard } from "../components/ui/projects/ProjectCard";
import { useState } from "react";

const PROJECTS = [
  {
    id: "project_1",
    name: "Projeto 1",
    src: "/test.png",
    resume: "Resumo do projeto 1",
  },
  {
    id: "project_2",
    name: "Projeto 2",
    src: "/test.png",
    resume: "Resumo do projeto 2",
  },
  {
    id: "project_3",
    name: "Projeto 3",
    src: "/test.png",
    resume: "Resumo do projeto 3",
  },
  {
    id: "project_4",
    name: "Projeto 4",
    src: "/test.png",
    resume: "Resumo do projeto 4",
  },
  {
    id: "project_5",
    name: "Projeto 5",
    src: "/test.png",
    resume:
      "Resumo do projeto Resumo do projeto Resumo do projeto Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5Resumo do projeto 5555Resumo do projeto 5",
  },
  {
    id: "project_6",
    name: "Projeto 6",
    src: "/test.png",
    resume: "Resumo do projeto 6",
  },
  {
    id: "project_7",
    name: "Projeto 7",
    src: "/test.png",
    resume: "Resumo do projeto 7",
  },
];

const ITEMS_PER_PAGE = 6;

export function Projects() {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(PROJECTS.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginated = PROJECTS.slice(start, start + ITEMS_PER_PAGE);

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
            lineClamp={4}
          />
        ))}
      </div>

      {/* Paginação */}
      <div className="flex items-center gap-2 text-sm">
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1}
          className="px-3 py-1 border border-[#3b4261] rounded hover:bg-[#3b4261] disabled:opacity-30 transition-colors"
        >
          ←
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`px-3 py-1 border rounded transition-colors ${
              p === page
                ? "border-[#7aa2f7] text-[#7aa2f7]"
                : "border-[#3b4261] hover:bg-[#3b4261]"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page === totalPages}
          className="px-3 py-1 border border-[#3b4261] rounded hover:bg-[#3b4261] disabled:opacity-30 transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
}
