import type { Plugin } from "vite";

const DEFAULT_TITLE = "Felipe de Almeida Gomes | Portfólio";
const DEFAULT_DESCRIPTION =
  "Portfólio de Felipe de Almeida Gomes — desenvolvedor backend com foco em Python, FastAPI, Java e Oracle PL/SQL.";
const DEFAULT_URL = "https://felipe-agomes.github.io/portfolio-neovim";

export function htmlEnv(env: Record<string, string>): Plugin {
  const values: Record<string, string> = {
    "%APP_TITLE%": env.VITE_APP_TITLE ?? DEFAULT_TITLE,
    "%APP_DESCRIPTION%": env.VITE_APP_DESCRIPTION ?? DEFAULT_DESCRIPTION,
    "%APP_URL%": (env.VITE_APP_URL ?? DEFAULT_URL).replace(/\/$/, ""),
  };

  return {
    name: "html-env",
    transformIndexHtml(html): string {
      return Object.entries(values).reduce(
        (result, [token, value]) => result.replaceAll(token, value),
        html,
      );
    },
  };
}
