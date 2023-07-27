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
        txt: {
          black: {
            1: '#000000',
            2: '#040404',
            3: '#202020',
            5: '#6e6e6e',
          },
          blue: {
            1: '#1a85fa',
          },
        },
      },
      boxShadow: {
        main: '0px 0px 8px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
