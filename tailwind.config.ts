import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: "#FAF7F2",
          sand: "#F5F0E8",
          terracotta: "#C67B5C",
          terracottaDark: "#A85D3F",
          sage: "#7A8B6E",
          ink: "#2C2420",
          body: "#5C5348",
          muted: "#9A9189"
        }
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 70px rgba(44, 36, 32, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
