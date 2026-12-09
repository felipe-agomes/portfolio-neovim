import type { CvView, ResolvedProfile } from "../types/cv";
import type { Profile } from "../types/profile";

function pickById<T extends { id: string }>(items: T[], ids: string[]): T[] {
  return ids
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is T => item !== undefined);
}

export function resolveCv(profile: Profile, view: CvView): ResolvedProfile {
  const experience = view.experience
    .map((selection) => {
      const item = profile.experience.find((candidate) => candidate.id === selection.id);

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
    ...profile,
    career: {
      ...profile.career,
      headline: view.headline ?? profile.career.headline,
      summary: view.summary ?? profile.career.summary,
      long_bio: view.long_bio ?? profile.career.long_bio,
      objectives: view.objectives ?? profile.career.objectives,
    },
    experience,
    projects: pickById(profile.projects, view.projects),
    skills: pickById(profile.skills, view.skills),
    education: pickById(profile.education, view.education),
    certifications: pickById(profile.certifications, view.certifications),
    spoken_languages: pickById(profile.spoken_languages, view.spoken_languages),
    highlightSkills: view.highlight_skills,
  };
}
