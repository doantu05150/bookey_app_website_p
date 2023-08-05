/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: '1rem',
      },
      colors: {
        card: {
          gray: '#f6f6f6',
        },
        main: {
          black: {
            1: '#000000',
            2: '#040404',
            3: '#202020',
            5: '#6e6e6e',
            6: '#131313',
          },
          blue: {
            1: '#1a85fa',
            2: '#0A84FF',
          },
          indigo: '#5E5CE6',
          purple: '#BF5AF2',
          pink: '#F14DD7',
          red: '#FF5047',
          orange: '#FF9F0A',
          yellow: '#FFD60A',
          green: '#32D74B',
          teal: '#64D2FF',
          cyan: '#50EFEA',
          white: '#FFFFFF',
        },
      },
      boxShadow: {
        main: '0px 0px 8px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
