export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#020617",
        accent: "#22d3ee",
        accentDark: "#0dd9f9",
      },
      boxShadow: {
        glow: "0 20px 120px rgba(34, 211, 238, 0.12)",
      },
    },
  },
  plugins: [],
};
