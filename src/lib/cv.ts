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

function isIdList(value: unknown): value is JsonObject[] {
  return (
    Array.isArray(value) && value.every((item) => isJsonObject(item) && typeof item.id === "string")
  );
}

function patchIdList(items: JsonObject[], patch: JsonObject, path: string): void {
  for (const [id, itemPatch] of Object.entries(patch)) {
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`overrides: '${id}' não existe em ${path}.`);
    }

    if (itemPatch === null) {
      items.splice(index, 1);
      continue;
    }

    if (!isJsonObject(itemPatch)) {
      throw new Error(`overrides: ${path}.${id} deve ser um objeto ou null.`);
    }

    mergePatch(items[index]!, itemPatch, `${path}.${id}`);
  }
}

function mergePatch(target: JsonObject, patch: JsonObject, path = ""): void {
  for (const [key, value] of Object.entries(patch)) {
    const itemPath = path ? `${path}.${key}` : key;
    const current = target[key];

    if (value === null) {
      target[key] = null;
    } else if (isJsonObject(value) && isIdList(current)) {
      patchIdList(current, value, itemPath);
    } else if (isJsonObject(value) && isJsonObject(current)) {
      mergePatch(current, value, itemPath);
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

      if (!isIdList(items)) {
        throw new Error(`overrides: seção '${section}' inválida.`);
      }

      patchIdList(items, patch, section);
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

export function mergeViews(base: CvView, child: CvView): CvView {
  const merged: CvView = { ...base, ...child };
  delete merged.extends;

  return merged;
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
