/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        button: "#2D7597",
        button_hover: "#1B5875",
        background: "#F7F7F7",
        label: "#FD933F",
      },
      fontFamily: {
        sans: ["PingFang SC", "PingFang SC", "sans-serif"],
      },
      fontSize: {
        title: "3.75rem",
        small_title: "2.5rem",
        paragraph: "1.125rem",
        logo: "2.25rem",
        button: "1rem",
      },
    },
  },
  plugins: [],
};
