import type { JSX } from "react";

interface ProjectCardProps {
  id: string;
  name: string;
  content: string;
  stack?: string[];
}

export function ProjectCard({ id, name, content, stack = [] }: ProjectCardProps): JSX.Element {
  return (
    <article className="w-full min-w-80 max-w-120 flex flex-col gap-4 text-accent">
      <div className="flex gap-4">
        <h2>{name}</h2>
        <p className="text-muted italic">{`// ${id}`}</p>
      </div>

      <div className="rounded-lg border border-accent p-4 flex flex-col gap-4 text-xs">
        <p className="text-bright">{content}</p>

        {stack.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <li key={item} className="px-2 py-0.5 rounded bg-overlay text-accent">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
