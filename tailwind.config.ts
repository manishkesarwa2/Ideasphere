import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Brand foundations (2026 redesign)
        navy: {
          50: "#f1f2f6",
          100: "#e1e4ec",
          200: "#c3c8d6",
          300: "#9aa1b5",
          400: "#6b7389",
          500: "#4a5269",
          600: "#343b52",
          700: "#1f2640",
          800: "#0f1738",
          900: "#0a1028",
          950: "#060a1c",
        },
        electric: {
          50: "#eef3ff",
          100: "#dbe5ff",
          200: "#b9ccff",
          300: "#8eabff",
          400: "#5f85ff",
          500: "#3b64ff",
          600: "#2547eb",
          700: "#1d38c4",
          800: "#1c329c",
          900: "#1c2f7b",
        },
        violet: {
          50: "#f3f0ff",
          100: "#e9e3ff",
          200: "#d4caff",
          300: "#b6a3ff",
          400: "#9775ff",
          500: "#7c4dff",
          600: "#6c2ff2",
          700: "#5b22d0",
          800: "#4b1fa8",
          900: "#3f1d88",
        },
        // Cool "ice" neutrals for light sections
        mist: {
          50: "#f4f6fc",
          100: "#eaeef8",
          200: "#dbe1f0",
        },
        cyan: {
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
        },
        // Legacy palettes kept so older pages keep rendering
        primary: {
          50: "#eef3ff",
          100: "#dbe5ff",
          200: "#b9ccff",
          300: "#8eabff",
          400: "#5f85ff",
          500: "#3b64ff",
          600: "#2547eb",
          700: "#1d38c4",
          800: "#1c329c",
          900: "#1c2f7b",
        },
        accent: {
          50: "#f3f0ff",
          100: "#e9e3ff",
          200: "#d4caff",
          300: "#b6a3ff",
          400: "#9775ff",
          500: "#7c4dff",
          600: "#6c2ff2",
          700: "#5b22d0",
          800: "#4b1fa8",
          900: "#3f1d88",
        },
        dark: {
          50: "#f5f7fa",
          100: "#e4e9f0",
          200: "#c5cfe0",
          300: "#9aa8c0",
          400: "#6b7a99",
          500: "#475569",
          600: "#24326d",
          700: "#18224f",
          800: "#0f1738",
          900: "#0a1028",
        },
      },
      maxWidth: {
        site: "78rem",
      },
      keyframes: {
        "orbit-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "orbit-slow": "orbit-spin 60s linear infinite",
        "orbit-slower": "orbit-spin 90s linear infinite reverse",
      },
    },
  },
  plugins: [],
};
export default config;
