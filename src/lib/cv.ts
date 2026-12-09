import type { CvOverrides, CvView, ResolvedProfile } from "../types/cv";
import type { Profile } from "../types/profile";

type JsonObject = Record<string, unknown>;

const LIST_SECTIONS = [
  "experience",
  "projects",
  "skills",
  "education",
  "certifications",
  "spoken_languages",
] as const;

function isJsonObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergePatch(target: JsonObject, patch: JsonObject): void {
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) {
      target[key] = null;
    } else if (isJsonObject(value) && isJsonObject(target[key])) {
      mergePatch(target[key], value);
    } else {
      target[key] = structuredClone(value);
    }
  }
}

export function applyOverrides(profile: Profile, overrides?: CvOverrides): Profile {
  if (!overrides) {
    return profile;
  }

  const data = structuredClone(profile) as unknown as JsonObject;
  const sections = overrides as Record<string, Record<string, unknown> | undefined>;

  for (const [section, patch] of Object.entries(sections)) {
    if (!patch) {
      continue;
    }

    if ((LIST_SECTIONS as readonly string[]).includes(section)) {
      const items = data[section];

      if (!Array.isArray(items)) {
        throw new Error(`overrides: seção '${section}' inválida.`);
      }

      const byId = new Map<string, JsonObject>();
      for (const item of items) {
        if (isJsonObject(item) && typeof item.id === "string") {
          byId.set(item.id, item);
        }
      }

      for (const [id, itemPatch] of Object.entries(patch)) {
        const item = byId.get(id);

        if (!item) {
          throw new Error(`overrides: '${id}' não existe em ${section}.`);
        }

        mergePatch(item, itemPatch as JsonObject);
      }
    } else {
      const target = data[section];

      if (!isJsonObject(target)) {
        throw new Error(`overrides: seção '${section}' não pode ser sobrescrita.`);
      }

      mergePatch(target, patch);
    }
  }

  return data as unknown as Profile;
}

function pickById<T extends { id: string }>(items: T[], ids: string[]): T[] {
  return ids
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is T => item !== undefined);
}

export function resolveCv(profile: Profile, view: CvView): ResolvedProfile {
  const base = applyOverrides(profile, view.overrides);

  const experience = view.experience
    .map((selection) => {
      const item = base.experience.find((candidate) => candidate.id === selection.id);

      if (!item) {
        return undefined;
      }

      const achievements = selection.bullets
        ? item.achievements.filter((achievement) => selection.bullets?.includes(achievement.id))
        : item.achievements;

      return { ...item, achievements };
    })
    .filter((item): item is Profile["experience"][number] => item !== undefined);

  return {
    ...base,
    career: {
      ...base.career,
      headline: view.headline ?? base.career.headline,
      summary: view.summary ?? base.career.summary,
      long_bio: view.long_bio ?? base.career.long_bio,
      objectives: view.objectives ?? base.career.objectives,
    },
    experience,
    projects: pickById(base.projects, view.projects),
    skills: pickById(base.skills, view.skills),
    education: pickById(base.education, view.education),
    certifications: pickById(base.certifications, view.certifications),
    spoken_languages: pickById(base.spoken_languages, view.spoken_languages),
    highlightSkills: view.highlight_skills,
  };
}
