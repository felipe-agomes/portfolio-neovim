import { JSON_SCHEMA, load } from "js-yaml";
import profileYaml from "../data/profile.yml?raw";
import type { Profile } from "../types/profile";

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

const parsed = load(profileYaml, { schema: JSON_SCHEMA });

if (!isProfile(parsed)) {
  throw new Error("profile.yml inválido");
}

export const profile = parsed;
