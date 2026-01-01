import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'comic-yellow': '#FFD700',
        'hero-red': '#E53935',
        'justice-blue': '#1E88E5',
        'comic-black': '#000000',
        'halftone-white': '#F5F5F5',
      },
      fontFamily: {
        'heading': ['var(--font-noto-sans-jp)', 'sans-serif'],
        'body': ['var(--font-noto-sans-jp)', 'Hiragino Kaku Gothic ProN', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
