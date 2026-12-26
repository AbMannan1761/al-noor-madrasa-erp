import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        madrasa: {
          950: "#03120e",
          900: "#061d17",
          850: "#0a2720",
          800: "#0f352b",
          700: "#15493c",
          gold: "#d4af37",
          "gold-light": "#f3d576",
        },
      },
      fontFamily: {
        sans: ["var(--font-hind-siliguri)", "var(--font-jakarta)", "sans-serif"],
        arabic: ["var(--font-amiri)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
