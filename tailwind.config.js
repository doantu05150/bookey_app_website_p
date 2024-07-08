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
        card: {
          1: '#F9F9F9',
          2: '#FFFFFF',
          3: '#F2F2F2',
          4: '#E8E8E8',
          5: '#131313',
        },
        line: {
          1: '#F6F6F6',
          2: '#EEEEEE',
          3: '#E8E8E8',
          4: '#E2E2E2',
          5: '#DADADA',
          6: '#131313',
        },
        basic: {
          1: '#FFFFFF',
          2: '#E3E3E3',
          3: '#CACACA',
          4: '#B1B1B1',
          5: '#979797',
          6: '#7E7E7E',
          7: '#656565',
          8: '#4C4C4C',
          9: '#323232',
          10: '#131313',
        },
      },
      boxShadow: {
        main: '0px 0px 8px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
