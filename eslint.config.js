import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'

/**
 * Only the rules that catch something broken; nothing here is about style.
 *
 * The build cannot do this job. A Vue component compiles happily with a name
 * in its template that nothing defines, or an icon it never imported, and
 * fails only when somebody opens that screen. Both have reached a church that
 * way. `npm run lint` finds them in a few seconds.
 */
export default [
  { ignores: ['dist/**', 'public/**', 'src/icons/**', 'marketing/**', 'brand/**', 'References/**', '.claude/**'] },
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['**/*.{js,mjs,vue}'],
    linterOptions: { reportUnusedDisableDirectives: false },
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node, __APP_VERSION__: 'readonly' },
    },
    rules: {
      // A template naming something that was never defined or imported.
      'vue/no-undef-properties': 'error',
      'vue/no-undef-components': ['error', { ignorePatterns: ['RouterLink', 'RouterView', 'router-link', 'router-view'] }],
      'vue/no-unused-refs': 'error',
      // Code left behind by an edit. A caught error that is deliberately not
      // looked at, and a field taken out of an object on its way past, are fine.
      'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
      // An empty catch is how this codebase says "nothing to do about it".
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-irregular-whitespace': 'off',
      'no-control-regex': 'off',
      'no-useless-escape': 'off',
      // A prop and an import or ref that share a name are told apart as
      // `props.x` and `x`, which is how the front door's scenes read.
      'vue/no-dupe-keys': 'off',
      // Names here come from the app's own folders, so one word is enough.
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    // These two are handed an object to write into, on purpose: the settings
    // form's own model, and the ref a parent wants the scroller put in.
    files: ['src/components/settings/FieldList.vue', 'src/components/events/CalendarView.vue'],
    rules: { 'vue/no-mutating-props': 'off' },
  },
]
