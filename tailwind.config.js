/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}", "./*.{html,js}"],
  theme: {
    extend: {
      colors: {
        p: "#4F77FF",
        n: {
          700: "#120F1F",
          500: "#2D3958",
          300: "#7B88A8",
        },
        next: "#F9C45C",
        notify: "#EF3737",
        active: "#34C635"
      },
      fontFamily: {
        primary: ['Outfit', 'sans-serif'],
        secondary: ['DM Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
