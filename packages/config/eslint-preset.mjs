import js from '@eslint/js'
import next from '@next/eslint-plugin-next'
import prettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig(
	globalIgnores([
		'**/node_modules/',
		'**/.next/',
		'**/build/',
		'**/dist/',
		'**/public/',
		'.claude/',
	]),
	js.configs.recommended,
	tseslint.configs.recommended,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
		rules: {
			'@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
			'array-callback-return': 'error',
			eqeqeq: ['error', 'always', { null: 'ignore' }],
			'no-empty': ['error', { allowEmptyCatch: true }],
			'no-eval': 'error',
			'no-implied-eval': 'error',
			'no-self-compare': 'error',
			'no-template-curly-in-string': 'error',
			'no-throw-literal': 'error',
			'no-unmodified-loop-condition': 'error',
			'no-unreachable-loop': 'error',
		},
	},
	{
		files: ['apps/**'],
		extends: [next.flatConfig.coreWebVitals],
	},
	{
		files: ['apps/**', 'packages/**'],
		extends: [reactHooks.configs['recommended-latest']],
	},
	{
		files: ['**/tailwind.config.*'],
		rules: { '@typescript-eslint/no-require-imports': 'off' },
	},
	{
		files: ['cypress/**'],
		rules: {
			'@typescript-eslint/no-namespace': 'off',
			'@typescript-eslint/no-unused-expressions': 'off',
		},
	},
	prettier,
)
