import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";

export function spaFallback(): Plugin {
  let outDir = "dist";

  return {
    name: "spa-fallback",
    apply: "build",
    configResolved(config): void {
      outDir = config.build.outDir;
    },
    closeBundle(): void {
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}
