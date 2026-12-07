import type { JSX } from "react";
import { Button } from "./Button";
import { app } from "../config/app";

interface ProjectCardProps {
  id: string;
  name: string;
  content: string;
  src: string;
  viewProjectLink?: string;
  lineClamp?: number;
}

export function ProjectCard({
  id,
  name,
  content,
  src,
  viewProjectLink,
  lineClamp = 4,
}: ProjectCardProps): JSX.Element {
  const openProject = (): void => {
    if (viewProjectLink) {
      window.open(viewProjectLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="w-full min-w-80 max-w-120 flex flex-col gap-4 text-accent">
      <div className="flex gap-4">
        <h2>{name}</h2>
        <p className="text-muted italic">{`// ${id}`}</p>
      </div>
      <div className="rounded-lg overflow-hidden border border-accent">
        <div className="w-full">
          <img alt={name} src={src} className="w-full h-full object-cover object-top" />
        </div>
        <div className="flex flex-col gap-4 p-4 text-xs border-t border-accent">
          <p
            className={`text-bright overflow-hidden`}
            style={{
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: lineClamp,
              minHeight: `calc(${lineClamp} * 1lh)`,
            }}
          >
            {content}
          </p>

          <Button
            isDisabled={!viewProjectLink}
            className="self-start"
            text={app.labels.viewProject}
            onClick={openProject}
          />
        </div>
      </div>
    </div>
  );
}
