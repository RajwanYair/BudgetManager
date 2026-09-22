import { defineConfig } from "vite";

export default defineConfig({
  base: "/BudgetManager/",
  root: ".",
  publicDir: "public",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replaceAll("\\", "/");
          if (normalizedId.endsWith("/src/sections/onboarding.ts"))
            return "onboarding";
          if (
            normalizedId.endsWith("/src/sections/analytics.ts") ||
            normalizedId.endsWith("/src/engine/insights-engine.ts")
          )
            return "analytics";
          if (
            normalizedId.endsWith("/src/sections/achievements.ts") ||
            normalizedId.endsWith("/src/engine/gamification-engine.ts")
          )
            return "gamification";
          if (
            normalizedId.endsWith("/src/sections/split.ts") ||
            normalizedId.endsWith("/src/engine/split-engine.ts")
          )
            return "split";
          if (
            normalizedId.endsWith("/src/sections/recurring.ts") ||
            normalizedId.endsWith("/src/engine/recurring-engine.ts")
          )
            return "recurring";
          if (
            normalizedId.endsWith("/src/services/sheets.ts") ||
            normalizedId.endsWith("/src/services/auth.ts")
          )
            return "sync";
          return undefined;
        },
      },
    },
  },
  server: {
    open: true,
  },
});
