import { JSON_SCHEMA, load } from "js-yaml";
import cvJavaYaml from "../data/cv.yml?raw";
import cvPythonYaml from "../data/cv-python.yml?raw";
import profileYaml from "../data/profile.yml?raw";
import type { CvView } from "../types/cv";
import type { Profile } from "../types/profile";
import { resolveCv } from "./cv";

function isProfile(value: unknown): value is Profile {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Partial<Profile>;

  return (
    typeof candidate.person?.name === "string" &&
    typeof candidate.career?.headline === "string" &&
    Array.isArray(candidate.experience) &&
    Array.isArray(candidate.projects) &&
    Array.isArray(candidate.skills)
  );
}

function isCvView(value: unknown): value is CvView {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Partial<CvView>;

  return (
    Array.isArray(candidate.highlight_skills) &&
    Array.isArray(candidate.experience) &&
    Array.isArray(candidate.projects) &&
    Array.isArray(candidate.skills)
  );
}

function parse<T>(yaml: string, guard: (value: unknown) => value is T, name: string): T {
  const parsed = load(yaml, { schema: JSON_SCHEMA });

  if (!guard(parsed)) {
    throw new Error(`${name} inválido`);
  }

  return parsed;
}

const baseProfile = parse(profileYaml, isProfile, "profile.yml");

const cvViews: Record<"java" | "python", CvView> = {
  java: parse(cvJavaYaml, isCvView, "cv.yml"),
  python: parse(cvPythonYaml, isCvView, "cv-python.yml"),
};

export const cvView = import.meta.env.VITE_CV_VIEW === "python" ? "python" : "java";

export const profile = resolveCv(baseProfile, cvViews[cvView]);
