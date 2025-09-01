/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(220, 60%, 95%)',
          100: 'hsl(220, 60%, 90%)',
          500: 'hsl(220, 60%, 50%)',
          600: 'hsl(220, 60%, 45%)',
          700: 'hsl(220, 60%, 40%)',
        },
        accent: {
          500: 'hsl(180, 40%, 60%)',
        },
        background: 'hsl(210, 25%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(220, 30%, 20%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px',
      },
      boxShadow: {
        card: '0 4px 16px hsla(0,0%,0%,0.08)',
        modal: '0 24px 64px hsla(0,0%,0%,0.24)',
      },
    },
  },
  plugins: [],
}