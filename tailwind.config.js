/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        frost: "#F6F7F4",
        ink: "#18241F",
        forest: { DEFAULT: "#176B52", dark: "#10543F", light: "#E0EEE7" },
        rec: "#3D8B68",
        mist: "#DEE5E0",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
