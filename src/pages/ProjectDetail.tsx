import type { JSX } from "react";
import { ExternalLink, Github } from "lucide-react";
import { useParams } from "react-router";
import { PageHeader } from "../components/PageHeader";
import { PrivateRepoBadge } from "../components/PrivateRepoBadge";
import { app } from "../config/app";
import { PROJECT_KIND_LABELS } from "../config/projectKind";
import { profile } from "../lib/profile";

interface SectionProps {
  title: string;
  children: JSX.Element;
}

function Section({ title, children }: SectionProps): JSX.Element {
  return (
    <section className="space-y-2">
      <h2 className="text-yellow font-bold text-sm uppercase tracking-wider">{`// ${title}`}</h2>
      {children}
    </section>
  );
}

export function ProjectDetail(): JSX.Element {
  const { projectId } = useParams();
  const project = profile.projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="space-y-6">
        <PageHeader title="Project not found" badge="404" tone="accent" />
        <p className="text-muted italic">/* projeto não encontrado */</p>
      </div>
    );
  }

  const hasLinks = Boolean(project.links && project.links.length > 0);
  const isPrivate = project.kind === "work" && !hasLinks;

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <PageHeader
        title={project.name}
        badge={`${app.projectPath}/projects/${project.id}.md`}
        tone="accent"
      />

      <div className="flex flex-wrap items-center gap-3 text-xs">
        <span className="px-2 py-0.5 rounded bg-overlay text-muted uppercase tracking-wider">
          {PROJECT_KIND_LABELS[project.kind]}
        </span>
        <span className="text-muted italic">{`// ${project.context}`}</span>

        {project.links && project.links.length > 0 && (
          <span className="flex items-center gap-3">
            {project.links.map((link) => {
              const Icon = link.url.includes("github.com") ? Github : ExternalLink;

              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-accent hover:text-cyan transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {link.label}
                </a>
              );
            })}
          </span>
        )}

        {isPrivate && <PrivateRepoBadge />}
      </div>

      <p className="text-fg leading-relaxed">{project.summary}</p>

      {project.stack.length > 0 && (
        <ul className="flex flex-wrap gap-2 text-xs">
          {project.stack.map((tech) => (
            <li key={tech} className="px-2 py-0.5 rounded bg-overlay text-accent">
              {tech}
            </li>
          ))}
        </ul>
      )}

      {project.problem && (
        <Section title="Problema">
          <p className="text-fg leading-relaxed">{project.problem}</p>
        </Section>
      )}

      {project.solution && (
        <Section title="Solução">
          <p className="text-fg leading-relaxed">{project.solution}</p>
        </Section>
      )}

      {project.architecture && (
        <Section title="Arquitetura">
          <pre className="code-scrollbar text-cyan text-xs leading-5 overflow-x-auto">
            {project.architecture}
          </pre>
        </Section>
      )}

      {project.metrics?.after && (
        <Section title="Resultados">
          <p className="text-fg text-sm">
            {project.metrics.before && (
              <span className="text-muted line-through">{project.metrics.before} </span>
            )}
            <span className="text-accent">→ </span>
            <span className="text-yellow font-bold">{project.metrics.after}</span>
          </p>
        </Section>
      )}

      {project.examples && project.examples.length > 0 && (
        <Section title="Exemplos">
          <div className="space-y-4">
            {project.examples.map((example) => (
              <div key={example.id} className="space-y-2">
                <p className="text-muted italic text-xs">{example.label}</p>
                <div className="bg-deep border border-line rounded overflow-hidden text-xs font-mono">
                  <pre className="code-scrollbar p-3 text-bright overflow-x-auto">
                    {example.request}
                  </pre>
                  <pre className="code-scrollbar p-3 text-fg border-t border-line overflow-x-auto">
                    {example.response}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
