import js from '@eslint/js'

export default [
	// Use ESLint's recommended rules as base
	js.configs.recommended,
	{
		files: ['**/*.js', '**/*.mjs'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			// Add Node.js globals manually
			globals: {
				console: 'readonly',
				process: 'readonly',
				Buffer: 'readonly',
				__dirname: 'readonly',
				__filename: 'readonly',
				global: 'readonly',
				performance: 'readonly',
				setTimeout: 'readonly',
				clearTimeout: 'readonly',
				setInterval: 'readonly',
				clearInterval: 'readonly'
			}
		},
		rules: {
			// Only override what you specifically want different from recommended
			'indent': ['error', 'tab'],
			'quotes': ['error', 'single'],
			'semi': ['error', 'never'],
			'no-console': 'off', // Allow console.log in your library
			'no-unused-vars': ['error', {
				argsIgnorePattern: '^_',
				varsIgnorePattern: '^_'
			}]
		}
	},
	{
		ignores: [
			'node_modules/**',
			'dist/**',
			'tmp/**',
			'*.d.ts',
			// Skip TypeScript files to avoid parsing errors
			'**/*.ts'
		]
	}
]
