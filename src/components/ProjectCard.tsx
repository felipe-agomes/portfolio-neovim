import type { JSX } from "react";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "../types/profile";

interface ProjectCardProps {
  project: Project;
}

const KIND_LABELS: Record<Project["kind"], string> = {
  work: "trabalho",
  personal: "pessoal",
  open_source: "open source",
};

export function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  const { id, name, kind, summary, stack, notes, links = [] } = project;

  return (
    <article className="w-full min-w-80 max-w-120 flex flex-col gap-4 text-accent">
      <div className="flex items-center gap-3">
        <h2>{name}</h2>
        <p className="text-muted italic">{`// ${id}`}</p>
        <span className="px-2 py-0.5 rounded bg-overlay text-[10px] uppercase tracking-wider text-muted">
          {KIND_LABELS[kind]}
        </span>
      </div>

      <div className="rounded-lg border border-accent p-4 flex flex-col gap-4 text-xs">
        <p className="text-bright">{summary}</p>

        {notes && <p className="text-muted italic">{`// ${notes}`}</p>}

        {stack.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <li key={item} className="px-2 py-0.5 rounded bg-overlay text-accent">
                {item}
              </li>
            ))}
          </ul>
        )}

        {links.length > 0 && (
          <ul className="flex flex-wrap gap-3">
            {links.map((link) => {
              const Icon = link.url.includes("github.com") ? Github : ExternalLink;

              return (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-accent hover:text-cyan transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </article>
  );
}
