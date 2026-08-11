import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

export const vuetify = createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#5B5FEF',
          secondary: '#03DAC6',
        },
      },
      dark: {
        colors: {
          primary: '#8B8FFF',
          secondary: '#03DAC6',
        },
      },
    },
  },
  icons: {
    defaultSet: 'mdi',
  },
})
