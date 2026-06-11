/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF5EB",
        offwhite: "#FFFFF8",
        burnt: "#E8621A",
        secondary: "#F4884A",
        ink: "#1C1008",
        muted: "#7A5C3A",
        line: "#EDE4D0",
      },
      fontFamily: {
        // Swap "Barlow Condensed" for "Perandory Condensed" once the real
        // font files are available (self-host via @font-face in globals.css).
        display: ["var(--font-display)", "Barlow Condensed", "sans-serif"],
        body: ["var(--font-body)", "DM Sans", "sans-serif"],
      },
      borderRadius: {
        sharp: "4px",
      },
      letterSpacing: {
        wider: "0.12em",
        widest: "0.22em",
      },
      boxShadow: {
        nav: "0 4px 24px -8px rgba(28, 16, 8, 0.18)",
        card: "0 12px 32px -16px rgba(28, 16, 8, 0.25)",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};
