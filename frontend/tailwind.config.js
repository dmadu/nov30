/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Replaces Tailwind's default screens so they match the MUI theme breakpoints.
    screens: {
      sm: '600px',
      md: '768px',
      lg: '1200px',
      xl: '1536px',
    },
    extend: {},
  },
  corePlugins: {
    // MUI CssBaseline is the only CSS reset.
    preflight: false,
  },
  plugins: [],
};
