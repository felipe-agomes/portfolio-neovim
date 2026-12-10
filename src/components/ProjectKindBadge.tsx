import type { JSX } from "react";
import { PROJECT_KIND_BADGES, PROJECT_KIND_LABELS } from "../config/projectKind";
import type { ProjectKind } from "../types/profile";

const BASE = "px-2 py-0.5 rounded border text-[10px] uppercase tracking-wider";

interface ProjectKindBadgeProps {
  kind: ProjectKind;
}

export function ProjectKindBadge({ kind }: ProjectKindBadgeProps): JSX.Element {
  return (
    <span className={`${BASE} ${PROJECT_KIND_BADGES[kind]}`}>{PROJECT_KIND_LABELS[kind]}</span>
  );
}
