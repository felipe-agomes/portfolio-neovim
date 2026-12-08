export const paths = {
  about: "/",
  experience: "/experience",
  projects: "/projects",
  skills: "/skills",
  contact: "/contact",
} as const;

export function projectPath(id: string): string {
  return `${paths.projects}/${id}`;
}
