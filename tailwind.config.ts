import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#181614',
        charcoal2: '#062021',
        forest: '#897151',
        latte: '#EAE3DA',
        pearl: '#F6F1EA'
      },
      fontFamily: { heading: ['"NT Epika"','serif'], body: ['ui-sans-serif','system-ui','sans-serif'] },
      container: { center: true, padding: '1rem' }
    }
  },
  plugins: []
}
export default config
