import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'dist-ssr', 'public/regwire', 'public/busstop', 'public/patchcord', 'public/probetip', 'public/casetrail', 'public/rowcall', 'public/pullthread', 'public/lockstep', 'public/tapehead']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    // Serverless functions and build scripts run in Node, not the browser
    files: ['api/**/*.js', 'scripts/**/*.{js,mjs}', 'security-middleware.js', 'vite.config.js'],
    languageOptions: { globals: { ...globals.node } },
  },
])
