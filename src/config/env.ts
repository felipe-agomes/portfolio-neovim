const read = (value: string | undefined, fallback: string) => value ?? fallback;

export const env = {
  appVersion: read(import.meta.env.VITE_APP_VERSION, "1.2.0"),
  pageSize: Number(read(import.meta.env.VITE_PAGE_SIZE, "6")),
  gitBranch: read(import.meta.env.VITE_GIT_BRANCH, "main"),
};
