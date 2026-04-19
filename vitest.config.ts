import { sharedVitestTestConfig } from '../tooling/vitest/base.mjs';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        ...sharedVitestTestConfig,
        environment: 'node',
        include: ['tests/**/*.test.ts'],
        coverage: {
            provider: 'v8',
            include: ['src/**/*.ts'],
            exclude: ['src/main.ts'],
            thresholds: {
                statements: 80,
                branches: 70,
                functions: 80,
                lines: 80,
            },
        },
    },
});
