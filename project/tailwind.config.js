/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2A2928',
        secondary: '#050505',
        accent: '#8F8B84',
        neutral: {
          50: '#FAFAFA',
          100: '#F3F2F1',
          200: '#E3E1DE',
          300: '#CBC7C2',
          400: '#A6A19A',
          500: '#79746D',
          600: '#5C5751',
          700: '#403D39',
          800: '#2A2928',
          900: '#171615',
        },
      },
      fontFamily: {
        'heading': ['Oswald', 'sans-serif'],
        'body': ['Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
};
