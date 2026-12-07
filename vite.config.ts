import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import type { Plugin } from "vite";

/**
 * O GitHub Pages não faz fallback de SPA. Copiar o index.html para 404.html
 * permite abrir rotas como /portfolio-neovim/projects diretamente.
 */
function githubPagesSpaFallback(): Plugin {
  let outDir = "dist";

  return {
    name: "github-pages-spa-fallback",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Projeto publicado como página de projeto: https://felipe-agomes.github.io/portfolio-neovim/
  base: command === "build" ? "/portfolio-neovim/" : "/",
  plugins: [react(), tailwindcss(), githubPagesSpaFallback()],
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
}));
