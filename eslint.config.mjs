import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-plugin-prettier';
import globals from 'globals';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
});

export default [
    {
        ignores: [
            'dist/**',
            'dist-github/**',
            'storybook-static/**',
            'scripts/public-overrides/**',
            'vitest.config.ts',
            'eslint.config.mjs',
        ],
    },
    ...compat.extends(
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:prettier/recommended',
    ),
    {
        plugins: {
            '@typescript-eslint': typescriptEslint,
            prettier,
        },
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
            parser: tsParser,
            ecmaVersion: 'latest',
            sourceType: 'module',
            parserOptions: {
                tsconfigRootDir: __dirname,
            },
        },
    },
    ...compat
        .extends(
            'plugin:react/recommended',
            'plugin:react/jsx-runtime',
            'plugin:@typescript-eslint/recommended',
        )
        .map((config) => ({
            ...config,
            files: ['**/*.ts?(x)'],
        })),
    {
        files: ['**/*.ts?(x)'],
        settings: {
            react: {
                version: '19.3.1',
            },
        },
        rules: {
            'react/self-closing-comp': 'warn',
            'react/prop-types': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/explicit-function-return-type': 'off',
        },
    },
];
