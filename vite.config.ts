import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import type { Plugin } from "vite";

const DEFAULT_TITLE = "Felipe de Almeida Gomes | Portfólio";
const DEFAULT_DESCRIPTION =
  "Portfólio de Felipe de Almeida Gomes — desenvolvedor backend com foco em Python, FastAPI, Java e Oracle PL/SQL.";

function spaFallback(): Plugin {
  let outDir = "dist";

  return {
    name: "spa-fallback",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}

function htmlEnv(env: Record<string, string>): Plugin {
  const values: Record<string, string> = {
    "%APP_TITLE%": env.VITE_APP_TITLE ?? DEFAULT_TITLE,
    "%APP_DESCRIPTION%": env.VITE_APP_DESCRIPTION ?? DEFAULT_DESCRIPTION,
  };

  return {
    name: "html-env",
    transformIndexHtml(html) {
      return Object.entries(values).reduce(
        (result, [token, value]) => result.replaceAll(token, value),
        html,
      );
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: command === "build" ? (env.VITE_BASE_PATH ?? "/portfolio-neovim/") : "/",
    plugins: [react(), tailwindcss(), spaFallback(), htmlEnv(env)],
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.ts",
      globals: true,
      coverage: {
        provider: "v8",
        reporter: ["text", "html", "lcov"],
        include: ["src/**/*.{ts,tsx}"],
        exclude: ["src/**/*.d.ts", "src/main.tsx", "src/test/**"],
        thresholds: {
          statements: 65,
          branches: 55,
          functions: 60,
          lines: 65,
        },
      },
    },
  };
});
