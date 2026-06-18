/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#EFC9D0',
        secondary: '#FBF4F1',
        accent: '#C89299',
        canvas: '#FEFAF8',
        sage: '#7B8074',
        blush: '#E3B4BD',
      },
      boxShadow: {
        soft: '0 20px 45px -26px rgba(200, 146, 153, 0.58)',
        glow: '0 8px 20px -14px rgba(166, 123, 131, 0.5)',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
