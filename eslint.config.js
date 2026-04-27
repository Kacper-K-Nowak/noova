import EsLintPluginVue from 'eslint-plugin-vue';
import EsLintVueI18n from '@intlify/eslint-plugin-vue-i18n';
import EsLintVueTypescript from '@vue/eslint-config-typescript';
/** Skipping the files that are being formatted by prettier -> reduce time */
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default [
  ...EsLintPluginVue.configs['flat/essential'],
  ...EsLintVueI18n.configs['flat/recommended'],
  ...EsLintVueTypescript(),
  skipFormatting,
  {
    rules: {
      'no-debugger': 'warn',
      'no-unused-expressions': 'warn',
      'no-unused-vars': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/no-unsafe-function-type': 'off',
      '@intlify/vue-i18n/no-raw-text': 'off',
      '@intlify/vue-i18n/no-missing-keys': 'off'
    }
  },
  /** Ignores needs to be in seperated config object
   * https://github.com/eslint/eslint/discussions/18304
   */
  { ignores: ['**/*.json'] },
  /** So does files? Not sure if it is necessary at all.
   * Each used config should have configured it by itself
   */
  { files: ['src/*'] }
];
