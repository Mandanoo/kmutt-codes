export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A5F",
      },
      fontFamily: {
        jersey: ["'Jersey 25'", "cursive"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};