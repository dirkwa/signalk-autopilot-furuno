const { defineConfig, globalIgnores } = require('eslint/config')
const js = require('@eslint/js')
const prettier = require('eslint-config-prettier/flat')
const globals = require('globals')

module.exports = defineConfig([
  globalIgnores(['node_modules', 'research']),

  {
    files: ['**/*.js'],
    extends: [js.configs.recommended, prettier],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node
    }
  }
])
