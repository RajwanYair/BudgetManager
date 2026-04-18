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
                },
            },
        },
    },
    server: {
        open: true,
    },
});
