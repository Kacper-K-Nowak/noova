import { createI18n } from 'vue-i18n';
import { vuetify } from './vuetify';

import pl from '@/locales/pl.json';
import en from '@/locales/en.json';

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  useScope: 'global',

  locale: window.navigator.language,
  fallbackLocale: 'pl',
  messages: {
    pl: pl,
    en: en
  }
});
export function getLocale(): string {
  return i18n.global.locale.value;
}

export function changeLanguage(newLocale: 'pl' | 'en'): void {
  if (!['en', 'pl', 'sh'].includes(newLocale)) {
    console.error('Invalid locale:', newLocale);
    return;
  }
  i18n.global.locale.value = newLocale;
  vuetify.locale.current.value = newLocale;
}
