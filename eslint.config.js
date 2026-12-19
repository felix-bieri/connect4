import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';

export default tseslint.config(
    // only lint TypeScript sources; compiled .js output in src/ is a build artifact
    { ignores: ['src/**/*.js', 'src/_old/**'] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['src/**/*.tsx'],
        ...react.configs.flat.recommended,
        settings: {
            react: { version: 'detect' }
        }
    },
    {
        files: ['src/**/*.{ts,tsx}'],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node
            }
        },
        rules: {
            // React is available as a UMD global (see tsconfig allowUmdGlobalAccess)
            'react/react-in-jsx-scope': 'off',
            // Express (error) handlers need the full (req, res, next) signature
            '@typescript-eslint/no-unused-vars': [
                'error',
                { args: 'none', varsIgnorePattern: '^_' }
            ]
        }
    }
);
