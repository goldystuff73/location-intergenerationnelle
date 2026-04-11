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
        gold: {
          50:  "#FDF9EC",
          100: "#FAF0C8",
          200: "#F5DE8A",
          300: "#EFC84A",
          400: "#D4AF37",
          500: "#C9A026",
          600: "#A8801B",
          700: "#856018",
          800: "#6B4D18",
          900: "#5A3F17",
        },
        obsidian: {
          50:  "#F5F5F5",
          100: "#E8E8E8",
          200: "#C8C8C8",
          300: "#9A9A9A",
          400: "#6B6B6B",
          500: "#3D3D3D",
          600: "#2A2A2A",
          700: "#1A1A1A",
          800: "#111111",
          900: "#0A0A0A",
        },
        cream: "#F5EDD6",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body:    ["var(--font-inter)", "system-ui", "sans-serif"],
        arabic:  ["var(--font-amiri)", "Amiri", "serif"],
      },
      backgroundImage: {
        "zellige-pattern":
          "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-up":      "fadeUp 0.8s ease-out forwards",
        "fade-in":      "fadeIn 1s ease-out forwards",
        "slide-right":  "slideRight 0.6s ease-out forwards",
        shimmer:        "shimmer 2.5s infinite",
        "border-glow":  "borderGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%":   { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        borderGlow: {
          "0%, 100%": { boxShadow: "0 0 8px 2px rgba(212, 175, 55, 0.3)" },
          "50%":      { boxShadow: "0 0 20px 6px rgba(212, 175, 55, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
