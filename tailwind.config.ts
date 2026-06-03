import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "primary-deep": "var(--color-primary-deep)",
        gold: "var(--color-gold)",
        cream: "var(--color-cream)",
        "near-black": "var(--color-near-black)",
        charcoal: "var(--color-charcoal)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        line: "var(--color-line)"
      },
      borderRadius: {
        card: "24px",
        "card-sm": "18px"
      },
      boxShadow: {
        soft: "0 16px 45px rgba(21, 21, 21, 0.07)",
        lift: "0 20px 55px rgba(245, 27, 23, 0.14)"
      },
      maxWidth: {
        container: "1280px"
      }
    }
  },
  plugins: []
};

export default config;
