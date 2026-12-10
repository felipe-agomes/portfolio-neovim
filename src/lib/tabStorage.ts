const TAB_STORAGE_KEY = "portfolio-neovim:tabs";

export function readTabIds(): string[] {
  try {
    const raw = sessionStorage.getItem(TAB_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

export function writeTabIds(ids: string[]): void {
  try {
    sessionStorage.setItem(TAB_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // armazenamento indisponível (modo privado ou cota cheia)
  }
}
