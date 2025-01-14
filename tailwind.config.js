/** @type {import('tailwindcss').Config} */
import { fonts, palette } from './src/theme'

export const content = [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}',
  './.storybook/**/*.{js,ts,jsx,tsx}',
]
export const darkMode = 'class'
export const theme = {
  fontFamily: {
    poppins: 'Poppins, IRANSans',
  },
  borderWidth: {
    DEFAULT: '1px',
    0: '0',
    2: '2px',
    4: '4px',
    8: '8px',
  },
  fontSize: fonts,
  fontWeight: {
    regular: 400,
    medium: 500,
    bold: 700,
  },
  boxShadow: {
    button: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
    none: 'none',
  },
  colors: palette,
}
export const plugins = []
