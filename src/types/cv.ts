import type { Profile } from "./profile";

export interface CvExperienceView {
  id: string;
  bullets?: string[];
  show_stack?: boolean;
}

type OverriddenItem = Record<string, unknown>;

export interface CvOverrides {
  person?: Record<string, unknown>;
  career?: Record<string, unknown>;
  experience?: Record<string, OverriddenItem>;
  projects?: Record<string, OverriddenItem>;
  skills?: Record<string, OverriddenItem>;
  education?: Record<string, OverriddenItem>;
  certifications?: Record<string, OverriddenItem>;
  spoken_languages?: Record<string, OverriddenItem>;
}

export interface CvView {
  extends?: string;
  lang: string;
  page_limit: number;
  headline?: string;
  summary?: string;
  long_bio?: string;
  objectives?: string;
  overrides?: CvOverrides;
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
