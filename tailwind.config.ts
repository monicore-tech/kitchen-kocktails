import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C97E',
          dark: '#A07830',
        },
        dark: {
          DEFAULT: '#0A0A0A',
          800: '#141414',
          700: '#1C1C1C',
          600: '#242424',
        },
        crimson: {
          DEFAULT: '#8B1A2E',
          dark: '#5C0F1E',
          light: '#B52240',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-overlay': 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.2) 100%)',
      },
    },
  },
  plugins: [],
}

export default config
