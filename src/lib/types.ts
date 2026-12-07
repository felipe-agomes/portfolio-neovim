export interface GitHubRepo {
  name: string;
}

export interface GitHubFileContent {
  content?: string;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  dt_start: Date;
  dt_end: Date;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  dt_start: Date;
  dt_end: Date;
}

export interface Link {
  site: string;
  label: string;
  link: string;
}

export interface Profile {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  about_me: string;
  summary: string;
  experience: Experience[];
  languages: string[];
  frameworks: string[];
  databases: string[];
  tools: string[];
  platforms: string[];
  practices: string[];
  soft_skills: string[];
  education: Education[];
  links: Link[];
}
