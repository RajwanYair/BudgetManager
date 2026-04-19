import { defineConfig } from 'vite';

export default defineConfig({
    base: '/BudgetManager/',
    root: '.',
    publicDir: 'public',
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        target: 'es2022',
        sourcemap: true,
        rollupOptions: {
            output: {
                manualChunks: {
                    'onboarding': ['./src/sections/onboarding.ts'],
                    'analytics': ['./src/sections/analytics.ts', './src/engine/insights-engine.ts'],
                    'gamification': ['./src/sections/achievements.ts', './src/engine/gamification-engine.ts'],
                    'split': ['./src/sections/split.ts', './src/engine/split-engine.ts'],
                    'recurring': ['./src/sections/recurring.ts', './src/engine/recurring-engine.ts'],
                    'sync': ['./src/services/sheets.ts', './src/services/auth.ts'],
                },
            },
        },
    },
    server: {
        open: true,
    },
});
