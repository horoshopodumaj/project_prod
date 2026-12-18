//eslint-disable-next-line 
module.exports = {
    env: {
        "browser": true,
        "es2021": true,
        jest: true
    },
    extends: [
        "eslint:recommended",
        "plugin:react/recommended",
        "plugin:@typescript-eslint/recommended",
        "plugin:i18next/recommended",
        "prettier"
    ],
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaFeatures: {
            jsx: true,
        },
        "ecmaVersion": "latest",
        "sourceType": "module"
    },
    plugins: [
        "react",
        '@typescript-eslint',
        "i18next",
        "react-hooks",
        "fsd-rules-plugin",
        "unused-imports",
    ],
    rules: {
        // "react/jsx-indent": [2, 4],
        // "react/jsx-indent-props": [2, 4],
        //"indent": [2, 4],
        "react/jsx-filename-extension": [
            2,
            { "extensions": [".js", ".jsx", ".tsx"] }
        ],
        "import/no-unresolved": "off",
        "import/prefer-default-export": "off",
        "no-unused-vars": "warn",
        "react/require-default-props": "off",
        "react/react-in-jsx-scope": "off",
        "react/jsx-props-no-spreading": "warn",
        "react/function-component-definition": "off",
        "no-shadow": "off",
        "import/extensions": "off",
        "import/no-extraneous-dependencies": "off",
        "no-underscore-dangle": "off",
        "react/prop-types": "off",
        "@typescript-eslint/ban-ts-comment": 'off',
        "i18next/no-literal-string": ['error', {
            markupOnly: true, 
            ignoreAttribute: 
            ['data-testid', 
                'to', 
                'target', 
                'align', 
                'gap', 
                'direction', 
                'justify', 
                'role',
                'as',
                'border',
                'feature'
            ]
        }],
        'max-len': ['error', { 
            ignoreComments: true, 
            code: 100, 
            ignorePattern: '^import\\s.+\\sfrom\\s.+;$'
        }],
        'linebreak-style': 0,
        "react-hooks/rules-of-hooks": "error", 
        "react-hooks/exhaustive-deps": "error" ,
        "no-undef": 'off',
        "fsd-rules-plugin/path-checker": ["error", { alias: '@' }],
        "fsd-rules-plugin/layer-imports": [
            'error',
            {
                alias: '@',
                ignoreImportPatterns: ['**/StoreProvider', '**/testing'],
            },
        ],
        "fsd-rules-plugin/public-api-imports": [
            'error', 
            { 
                alias: '@',
                testFilesPatterns: ['**/*.test.*', '**/*.stories.*', '**/StoreDecorators.tsx'],
            },
        ],
        'unused-imports/no-unused-imports': 'error',
        'react/jsx-max-props-per-line': ['error', { maximum: 3}]
    },
    root: true,
    globals: {
        __IS_DEV__: true,
        __API__: true,
        __PROJECT__: true
    },
    overrides: [
        {
            files: ['**/src/**/*.{test,stories}.{ts,tsx}'],
            rules: {
                "i18next/no-literal-string": 'off',
                'max-len': 'off'
            }
        }
    ]
}
