// Styles
import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';

// Vuetify
import { createVuetify } from 'vuetify';
import { pl, en, de, srLatn } from 'vuetify/locale';

export const vuetify = createVuetify({
  theme: {
    defaultTheme: 'noovaDark',
    themes: {
      noovaDark: {
        dark: true,
        colors: {
          background: '#0D0D0D',
          surface: '#1A1A1A',
          'surface-light': '#242424',
          'surface-variant': '#2A2A2A',
          primary: '#C9A96E',
          'primary-darken-1': '#A8874D',
          secondary: '#E8D5B0',
          accent: '#C9A96E',
          'on-background': '#F5F5F5',
          'on-surface': '#F5F5F5',
          'on-primary': '#0D0D0D',
          info: '#5B9BD5',
          success: '#6BBF6B',
          warning: '#E8D5B0',
          error: '#CF6679'
        }
      }
    }
  },
  locale: {
    locale: window.navigator.language,
    fallback: 'en',
    messages: { pl, en, de, srLatn }
  }
});
