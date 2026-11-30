import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
    globalIgnores([
        'vendor',
        'node_modules',
        'public',
        'bootstrap/cache',
        'resources/js/actions',
        'resources/js/routes',
        'resources/js/wayfinder',
    ]),
    js.configs.recommended,
    tseslint.configs.recommended,
    {
        files: ['resources/js/**/*.{ts,tsx}'],
        extends: [
            react.configs.flat.recommended,
            react.configs.flat['jsx-runtime'],
            reactHooks.configs.flat.recommended,
        ],
        languageOptions: { globals: globals.browser },
        settings: { react: { version: 'detect' } },
        rules: {
            // TypeScript already checks props
            'react/prop-types': 'off',
            '@typescript-eslint/consistent-type-imports': 'error',
        },
    },
    prettier,
]);
