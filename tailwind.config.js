/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      colors: {
        // Gmail-inspired primary blues
        primary: {
          50: '#e8f0fe',
          100: '#d2e3fc',
          200: '#aecbfa',
          300: '#8ab4f8',
          400: '#669df6',
          500: '#4285f4', // Gmail blue
          600: '#1a73e8',
          700: '#1967d2',
          800: '#185abc',
          900: '#174ea6',
          950: '#010080', // Navy blue
        },
        accent: {
          500: '#ea4335', // Gmail red accent
          600: '#d33b2c',
        },
        surface: {
          50: '#ffffff',
          100: '#f8f9fa', // Gmail light gray
          200: '#f1f3f4',
          300: '#e8eaed',
          400: '#dadce0',
        },
        text: {
          primary: '#202124', // Gmail dark text
          secondary: '#5f6368', // Gmail medium gray
          muted: '#80868b', // Gmail light gray
          inverse: '#ffffff',
        },
        success: {
          light: '#e6f4ea',
          DEFAULT: '#1e8e3e', // Gmail green
          dark: '#137333',
        },
        warning: {
          light: '#fef7e0',
          DEFAULT: '#f9ab00', // Gmail yellow
          dark: '#ea8600',
        },
        error: {
          light: '#fce8e6',
          DEFAULT: '#ea4335', // Gmail red
          dark: '#c5221f',
        },
        info: {
          light: '#e8f0fe',
          DEFAULT: '#1a73e8', // Gmail blue
          dark: '#1967d2',
        },
        // Additional Gmail colors
        gmail: {
          blue: '#4285f4',
          red: '#ea4335',
          yellow: '#fbbc04',
          green: '#34a853',
        },
        border: {
          light: '#e8eaed',
          DEFAULT: '#dadce0',
          dark: '#80868b',
        },
        navy: {
          DEFAULT: '#010080', // Navy blue
        },
      },
      boxShadow: {
        'gmail': '0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)',
        'gmail-hover': '0 1px 3px 0 rgba(60,64,67,.3), 0 4px 8px 3px rgba(60,64,67,.15)',
      },
      borderRadius: {
        'gmail': '8px',
      },
    },
  },
  plugins: [],
}