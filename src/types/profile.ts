export interface ProfileLocation {
  city: string;
  state: string;
  country: string;
}

export interface ProfileLink {
  id: string;
  label: string;
  url: string;
}

export interface Person {
  name: string;
  email: string;
  phone: string;
  location: ProfileLocation;
  links: ProfileLink[];
}

export interface Availability {
  work_models: string[];
  start: string;
}

export interface Career {
  since: string;
  headline: string;
  summary: string;
  long_bio: string;
  objectives: string;
  availability: Availability;
}

export interface AchievementMetric {
  before: string | null;
  after: string | null;
}

export interface Achievement {
  id: string;
  text: string;
  tags: string[];
  metrics?: AchievementMetric;
}

export interface ExperienceScaleClient {
  name: string;
  active_employees: number;
}

export interface ExperienceScale {
  employees: number | null;
  clients: number | null;
  team_size: number | null;
  largest_client: ExperienceScaleClient | null;
}

export interface Experience {
  id: string;
  company: string;
  company_description: string;
  role: string;
  start: string;
  end: string | null;
  location: string;
  work_model: string;
  scale: ExperienceScale;
  stack: string[];
  achievements: Achievement[];
  notes?: string;
}

export type ProjectKind = "work" | "personal" | "open_source";

export interface ProjectExample {
  id: string;
  label: string;
  request: string;
  response: string;
}

export interface Project {
  id: string;
  name: string;
  context: string;
  kind: ProjectKind;
  summary: string;
  stack: string[];
  links?: ProfileLink[];
  notes?: string;
  problem?: string;
  solution?: string;
  architecture?: string;
  metrics?: AchievementMetric;
  examples?: ProjectExample[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  type: string;
  start: string;
  end: string;
  status: string;
}

export interface Certification {
  id: string;
  name: string;
  institution: string;
  year: number;
  workload_hours: number | null;
  url: string | null;
}

export interface SpokenLanguage {
  id: string;
  language: string;
  level: string;
  notes?: string;
}

export interface Profile {
  version: number;
  person: Person;
  career: Career;
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  certifications: Certification[];
  spoken_languages: SpokenLanguage[];
  notes?: string;
}
