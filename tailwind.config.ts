import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
theme: {
  extend: {
    colors: {
      brand: colors.blue[500], // define a cor "brand"
      accent: colors.orange[400],
    },
  },
},

  plugins: [],
}

export default config
