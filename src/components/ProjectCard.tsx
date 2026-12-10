import type { JSX } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router";
import { projectPath } from "../config/paths";
import { PROJECT_KIND_LABELS } from "../config/projectKind";
import type { Project } from "../types/profile";
import { PrivateRepoBadge } from "./PrivateRepoBadge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  const { id, name, kind, summary, stack, notes, links = [] } = project;
  const isPrivate = kind === "work" && links.length === 0;

  return (
    <article className="w-full flex flex-col gap-4 text-accent">
      <div className="flex items-center gap-3">
        <h2>
          <Link to={projectPath(id)} className="hover:text-cyan transition-colors">
            {name}
          </Link>
        </h2>
        <p className="text-muted italic">{`// ${id}`}</p>
        <span className="px-2 py-0.5 rounded bg-overlay text-[10px] uppercase tracking-wider text-muted">
          {PROJECT_KIND_LABELS[kind]}
        </span>
        {isPrivate && <PrivateRepoBadge />}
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
