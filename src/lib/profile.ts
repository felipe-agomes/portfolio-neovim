import { JSON_SCHEMA, load } from "js-yaml";
import resolvedYaml from "../data/resolved.yml?raw";
import type { ResolvedProfile } from "../types/cv";

type CvViewKey = "cv-java" | "cv-python" | "portfolio";

interface ResolvedDocument {
  view: CvViewKey;
  profile: ResolvedProfile;
}

const VIEWS: readonly CvViewKey[] = ["cv-java", "cv-python", "portfolio"];

function isResolvedProfile(value: unknown): value is ResolvedProfile {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const profile = value as Partial<ResolvedProfile>;

  return (
    typeof profile.person?.name === "string" &&
    typeof profile.career?.headline === "string" &&
    Array.isArray(profile.experience) &&
    Array.isArray(profile.projects) &&
    Array.isArray(profile.skills) &&
    Array.isArray(profile.highlightSkills)
  );
}

function isResolvedDocument(value: unknown): value is ResolvedDocument {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const document = value as { view?: unknown; profile?: unknown };

  return (
    typeof document.view === "string" &&
    (VIEWS as readonly string[]).includes(document.view) &&
    isResolvedProfile(document.profile)
  );
}

function parseDocument(yaml: string): ResolvedDocument {
  const parsed: unknown = load(yaml, { schema: JSON_SCHEMA });

  if (!isResolvedDocument(parsed)) {
    throw new Error("resolved.yml inválido");
  }

  return parsed;
}

const document = parseDocument(resolvedYaml);

export const cvView = document.view;
export const profile = document.profile;
