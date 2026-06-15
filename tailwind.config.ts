import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "var(--color-base)",
        surface: "var(--color-surface)",
        panel: "var(--color-panel)",
        text: "var(--color-text)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        accent: {
          blue: "var(--color-accent-blue)",
          orange: "var(--color-accent-orange)"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(96,165,250,0.18), 0 24px 80px rgba(15,23,42,0.38)"
      },
      backgroundImage: {
        "panel-gradient":
          "linear-gradient(135deg, rgba(96,165,250,0.18), rgba(251,146,60,0.12))"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulsegrid: "pulsegrid 10s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" }
        },
        pulsegrid: {
          "0%, 100%": { opacity: "0.32" },
          "50%": { opacity: "0.55" }
        }
      }
    }
  },
  plugins: []
};

export default config;
