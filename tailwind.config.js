/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",           // Include your main HTML
    "./src/**/*.{js,jsx}"     // Include all JS and JSX files in src
  ],
  theme: {
    extend: {
       
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 1s ease-out forwards',
      },

    },
  },
  plugins: [],
}
