import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { htmlEnv } from "./vite/plugins/htmlEnv";
import { spaFallback } from "./vite/plugins/spaFallback";

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: command === "build" ? (env.VITE_BASE_PATH ?? "/portfolio-neovim/") : "/",
    plugins: [react(), tailwindcss(), spaFallback(), htmlEnv(env)],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react", "react-dom"],
            router: ["react-router"],
            motion: ["motion"],
            icons: ["lucide-react"],
          },
        },
      },
    },
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.ts",
      globals: true,
      testTimeout: 15_000,
      coverage: {
        provider: "v8",
        reporter: ["text", "html", "lcov"],
        include: ["src/**/*.{ts,tsx}"],
        exclude: ["src/**/*.d.ts", "src/main.tsx", "src/test/**"],
        thresholds: {
          statements: 72,
          branches: 65,
          functions: 72,
          lines: 75,
        },
      },
    },
  };
});
