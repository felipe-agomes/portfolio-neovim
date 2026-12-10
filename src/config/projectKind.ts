import type { ProjectKind } from "../types/profile";

export const PROJECT_KIND_LABELS: Record<ProjectKind, string> = {
  work: "trabalho",
  personal: "pessoal",
  open_source: "open source",
};

export const PROJECT_KIND_BADGES: Record<ProjectKind, string> = {
  work: "bg-yellow/10 text-yellow border-yellow/40",
  personal: "bg-cyan/10 text-cyan border-cyan/40",
  open_source: "bg-green/10 text-green border-green/40",
};
