const read = (value: string | undefined, fallback: string): string => value ?? fallback;

const readPageSize = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);

  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

export const env = {
  appTitle: read(import.meta.env.VITE_APP_TITLE, "Felipe de Almeida Gomes | Portfólio"),
  appVersion: read(import.meta.env.VITE_APP_VERSION, "1.2.0"),
  pageSize: readPageSize(import.meta.env.VITE_PAGE_SIZE, 6),
  gitBranch: read(import.meta.env.VITE_GIT_BRANCH, "main"),
};
