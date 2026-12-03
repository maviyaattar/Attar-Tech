/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#090B0E",
        foreground: "#F4F5F7",
        mat: {
          dark: "#090B0E",
          card: "#11141A",
          "card-hover": "#161B23",
          border: "#1F242D",
          "border-light": "#2E3644",
          blue: "#10B981",
          "blue-glow": "#34D399",
          "blue-light": "#6EE7B7",
          cyan: "#10B981",
          "cyan-light": "#34D399",
          emerald: "#10B981",
          muted: "#9CA3AF",
          subtle: "#6B7280",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
