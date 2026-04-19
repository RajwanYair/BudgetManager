import { createWebTsAppEslintConfig } from '../tooling/eslint/web-ts-app.mjs';

export default createWebTsAppEslintConfig({
    tsconfigRootDir: import.meta.dirname,
    sourceFiles: ['src/**/*.ts', '*.ts'],
    sourceProject: './tsconfig.json',
    testFiles: ['tests/**/*.test.ts'],
    swFiles: [],
    ignores: ['dist/**', 'node_modules/**', 'public/**', '*.mjs', '*.js'],
    sourceRules: {
        '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
        '@typescript-eslint/explicit-function-return-type': 'off',
        '@typescript-eslint/no-non-null-assertion': 'warn',
        'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
});
