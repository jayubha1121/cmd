import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        "paper-2": "#F1F5EE",
        ink: "#0B2A1A",
        "ink-2": "#4D5F54",
        line: "#C9D7CA",
        accent: "#3FBF5A",
        "accent-ink": "#15733A",
        mint: "#D6F4DC",
      },
      fontFamily: {
        heading: ["var(--font-nunito)", "Nunito", "Arial", "sans-serif"],
        sans: ["var(--font-nunito)", "Nunito", "Arial", "sans-serif"],
        mono: ["var(--font-nunito)", "Nunito", "Arial", "sans-serif"],
      },
      maxWidth: {
        "site": "1440px",
      },
      keyframes: {
        "ticker-scroll": {
          to: { transform: "translateX(-50%)" },
        },
        "rise-in": {
          from: { opacity: "0.72", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "board-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        "orbit-breathe": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" },
        },
        "fade-in": {
          from: { opacity: "0.65" },
          to: { opacity: "1" },
        },
        "grow-bar": {
          from: { transform: "scaleX(0.25)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        "ticker-scroll": "ticker-scroll 38s linear infinite",
        "rise-in": "rise-in 700ms ease-out both",
        "rise-in-delayed": "rise-in 800ms 100ms ease-out both",
        "rise-in-late": "rise-in 700ms 150ms ease both",
        "board-float": "board-float 8s ease-in-out infinite",
        "orbit-breathe": "orbit-breathe 9s ease-in-out infinite",
        "orbit-breathe-delayed": "orbit-breathe 9s -4.5s ease-in-out infinite",
        "fade-in": "fade-in 400ms ease-out",
        "fade-in-fast": "fade-in 300ms ease-out",
        "grow-bar": "grow-bar 950ms 350ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
