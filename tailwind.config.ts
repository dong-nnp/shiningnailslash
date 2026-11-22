import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-secondary": "var(--surface-secondary)",
        primary: "var(--primary)",
        "primary-hover": "var(--primary-hover)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        ink: "var(--text-primary)",
        muted: "var(--text-secondary)",
        border: "var(--border)",
        header: "var(--header-bg)",
        footer: "var(--footer-bg)",
        rose: "var(--accent-soft)",
      },
      boxShadow: {
        soft: "0 14px 36px rgba(73, 55, 49, 0.10)",
      },
    },
  },
  plugins: [],
} satisfies Config;
