module.exports = {
    extends: [
        'airbnb',
        'plugin:jsx-a11y/recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:react-hooks/recommended',
        'prettier',
        'plugin:jsonc/recommended-with-jsonc',
    ],
    settings: {
        react: {
            version: '17.0',
        },
    },
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaFeatures: {
            jsx: true,
        },
    },
    plugins: [
        '@typescript-eslint',
        'react',
        'jsx-a11y',
        'no-only-tests',
        'react-hooks',
        'jsonc',
        'eslint-comments',
        'unicorn',
    ],
    env: {
        browser: true,
    },
    globals: {
        util: false,
        shallow: false,
        mount: false,
        render: false,
        __DEV__: false,
        __TEST__: false,
        __PROD__: false,
        __FULL_ENV__: false,
    },
    rules: {
        // We use it for dynamic loading of files like json
        'global-require': 'off',
        // Used for things like __TEST__ or __docgenInfo
        'no-underscore-dangle': [
            'error',
            {
                allow: [
                    '__docgenInfo',
                    '__TEST__',
                    '__DEV__',
                    '__PROD__',
                    '__BUILD_PARAMS__',
                    '__FULL_ENV__',
                    '__JUTRO_VERSION__',
                    '__APP_ROOT__',
                    '_ITEM_ID_',
                    '_ITEM_DATA_',
                    '_ITEM_VALUE_',
                    '_ITEM_INDEX_',
                    '_ITEM_PATH_',
                    '_ITEM_CHILDREN_',
                ],
            },
        ],
        // Turned to error not a warning
        'no-alert': 'error',
        // We don't allow to add comments like todo or fixme
        'no-warning-comments': 'error',
        // Turned to error not a warning
        'no-console': 'error',
        // Turned to error not a warning
        'no-constant-condition': 'error',
        // Turned to error not a warning
        'func-names': 'error',
        'class-methods-use-this': 'off',
        // Turned to error not a warning
        'react-hooks/exhaustive-deps': 'error',
        // Turned to error not a warning
        '@typescript-eslint/no-non-null-assertion': 'error',
        // Turned to error not a warning
        '@typescript-eslint/explicit-module-boundary-types': 'error',
        // Turned to error not a warning
        '@typescript-eslint/no-explicit-any': 'error',
        // Turned to more strict error - always require {}
        curly: ['error', 'all'],
        'no-restricted-syntax': ['error', 'LabeledStatement', 'WithStatement'],
        'no-restricted-imports': [
            'error',
            {
                paths: [
                    {
                        name: 'react-router',
                        message: 'Import from react-router-dom instead.',
                    },
                ],
            },
        ],
        'no-use-before-define': 'off',
        // This rule forbids <T extends any> in generics, but it's needed to differentiate from JSX
        '@typescript-eslint/no-unnecessary-type-constraint': 'off',
        // Too many false positives
        'react/no-unstable-nested-components': 'off',
        'padding-line-between-statements': [
            'error',
            {
                blankLine: 'always',
                prev: '*',
                next: [
                    'return',
                    'if',
                    'switch',
                    'try',
                    'function',
                    'while',
                    'for',
                    'multiline-const',
                    'multiline-let',
                    'singleline-const',
                    'singleline-let',
                ],
            },
            {
                blankLine: 'always',
                prev: [
                    'return',
                    'if',
                    'switch',
                    'try',
                    'function',
                    'while',
                    'for',
                    'multiline-const',
                    'multiline-let',
                    'singleline-const',
                    'singleline-let',
                ],
                next: '*',
            },
            {
                blankLine: 'any',
                prev: [
                    'multiline-const',
                    'multiline-let',
                    'singleline-const',
                    'singleline-let',
                ],
                next: [
                    'multiline-const',
                    'multiline-let',
                    'singleline-const',
                    'singleline-let',
                ],
            },
        ],
        'import/extensions': 'off',
        'import/first': 'off',
        'import/no-dynamic-require': 'off',
        'import/no-extraneous-dependencies': 'off',
        'import/no-mutable-exports': 'off',
        'import/no-named-as-default': 'off',
        'import/no-unresolved': 'off',
        'import/no-webpack-loader-syntax': 'off',
        'import/prefer-default-export': 'off',
        'no-only-tests/no-only-tests': 'error',
        'react/button-has-type': 'off',
        'react/default-props-match-prop-types': 'off',
        'react/destructuring-assignment': 'off',
        'react/forbid-foreign-prop-types': 'off',
        'react/forbid-prop-types': 'off',
        'react/jsx-filename-extension': 'off',
        'react/jsx-fragments': ['error', 'element'],
        'react/jsx-props-no-spreading': 'off',
        'react/no-array-index-key': 'off',
        'react/no-find-dom-node': 'off',
        'react/no-unescaped-entities': 'off',
        'react/function-component-definition': 'off',
        'react/no-unused-prop-types': 'off',
        'react/prop-types': 'off',
        'react/require-default-props': 'off',
        'react/state-in-constructor': 'off',
        'react/static-property-placement': ['error', 'static public field'],
        // Prevents missing translations
        'react/jsx-no-literals': [
            'error',
            {
                ignoreProps: true,
            },
        ],
        'eslint-comments/no-unused-disable': 'error',
        // Typescript eslint overrides
        '@typescript-eslint/ban-ts-comment': 'off',
        // https://github.com/typescript-eslint/typescript-eslint/blob/master/packages/eslint-plugin/docs/rules/no-unused-vars.md
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': [
            'error',
            {
                ignoreRestSiblings: true,
            },
        ],

        // https://github.com/typescript-eslint/typescript-eslint/blob/master/packages/eslint-plugin/docs/rules/no-shadow.md
        'no-shadow': 'off',
        '@typescript-eslint/no-shadow': 'error',

        // https://github.com/typescript-eslint/typescript-eslint/blob/master/packages/eslint-plugin/docs/rules/no-useless-constructor.md
        'no-useless-constructor': 'off',
        '@typescript-eslint/no-useless-constructor': 'error',
        'no-template-curly-in-string': 'off',
        'unicorn/filename-case': [
            'error',
            {
                cases: {
                    camelCase: true,
                    pascalCase: true,
                    kebabCase: true,
                },
                ignore: [
                    '\\.*min\\.js$',
                    '\\.*(HTML|HOC|JSON|XSS|SVG|DEPRECATED|Deprecated|BDD|JWT)\\.*',
                ],
            },
        ],
    },
    overrides: [
        {
            files: ['./**!(jutro-translations)/*.json', './**/*.json5'],
            parser: 'jsonc-eslint-parser',
            plugins: ['jsonc'],
            rules: {
                'jsonc/comma-dangle': 'off',
                'jsonc/quote-props': 'off',
                'jsonc/quotes': 'off',
                'jsonc/key-spacing': [
                    'error',
                    {
                        beforeColon: false,
                        afterColon: true,
                    },
                ],
            },
        },
        {
            files: ['*.js', '*.mjs', '*.jsx'],
            rules: {
                '@typescript-eslint/no-var-requires': 'off',
                '@typescript-eslint/explicit-module-boundary-types': 'off',
            },
        },
        {
            files: [
                '*+(-test|.spec|.test).*',
                '**/tests/**',
                '**/__tests__/**',
            ],
            env: {
                jest: true,
            },
            rules: {
                'react/react-in-jsx-scope': 'off',
                'react/jsx-no-literals': 'off',
                'react/jsx-no-constructed-context-values': 'off',
            },
            globals: {
                fixture: true,
                Exception: true,
            },
        },
    ],
};
