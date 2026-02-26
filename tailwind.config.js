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
        brand: {
          navy: "#0F172A",     // Header, Sidebar, Text chính
          orange: "#FF5F1F",   // Buttons, Progress, AI Highlights
          white: "#FFFFFF",    // Background
          slate: "#F8FAFC",    // Background phụ (nền xám nhẹ)
        },
      },
      backgroundImage: {
        'gradient-neon': 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      },
    },
  },
  plugins: [],
};
export default config;