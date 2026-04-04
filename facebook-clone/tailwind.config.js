/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fb-blue':   '#1877f2',
        'fb-blue-h': '#166fe5',
        'fb-bg':     '#f0f2f5',
      },
      fontFamily: {
        fb: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
