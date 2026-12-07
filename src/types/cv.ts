import type { Profile } from "./profile";

export interface CvExperienceView {
  id: string;
  bullets?: string[];
  show_stack?: boolean;
}

export interface CvView {
  lang: string;
  page_limit: number;
  headline?: string;
  summary?: string;
  highlight_skills: string[];
  sections: string[];
  experience: CvExperienceView[];
  projects: string[];
  skills: string[];
  education: string[];
  certifications: string[];
  spoken_languages: string[];
}

export interface ResolvedProfile extends Profile {
  highlightSkills: string[];
}
