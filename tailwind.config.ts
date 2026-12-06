import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "var(--parchment)",
        olive: "var(--olive)",
        forest: "var(--forest)",
        cocoa: "var(--cocoa)",
        timber: "var(--timber)",
        sand: "var(--sand)",
        white: "#f4f1e4", // never pure white
        black: "#1a1712", // never pure black
        glacier: "var(--glacier)",
        mist: "var(--mist)",
        night: "var(--night)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        lake: "var(--lake)",
        star: "var(--star)",
        wine: "var(--wine)",
        accent: "var(--accent)",
        line: "var(--line)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        giant: ["clamp(3.4rem, 1rem + 8vw, 8rem)", { lineHeight: "0.95", letterSpacing: "-0.018em" }],
        h1: ["clamp(3.1rem, 1.5rem + 5.4vw, 6.4rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        h2: ["clamp(2.45rem, 1.6rem + 2.8vw, 4.1rem)", { lineHeight: "1.02", letterSpacing: "-0.012em" }],
        h3: ["clamp(1.8rem, 1.5rem + 1vw, 2.4rem)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
        body: ["0.9375rem", { lineHeight: "1.6" }],
        label: ["0.6875rem", { lineHeight: "1.5", letterSpacing: "0.1em" }],
      },
      spacing: { section: "clamp(2.25rem, 1.2rem + 3vw, 4rem)" },
      maxWidth: { site: "85rem" },
      borderRadius: { glass: "14px" },
      transitionTimingFunction: { soft: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
};

export default config;
