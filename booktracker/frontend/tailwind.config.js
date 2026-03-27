/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        ink: {
          50: "#f5f0eb",
          100: "#e8ddd2",
          200: "#d4bfa8",
          300: "#b89b7a",
          400: "#9a7a56",
          500: "#7d5f3c",
          600: "#634a2e",
          700: "#4a3621",
          800: "#312316",
          900: "#1a120b",
        },
        parchment: {
          50: "#fdfaf6",
          100: "#faf4ea",
          200: "#f4e9d4",
          300: "#ecdabc",
          400: "#e2c99f",
          500: "#d5b47e",
        },
        sage: {
          400: "#7d9b76",
          500: "#5f7d58",
          600: "#4a6344",
        },
        crimson: {
          400: "#c0504d",
          500: "#a03333",
          600: "#7d2222",
        },
        azure: {
          400: "#5b7fa6",
          500: "#3d6488",
          600: "#2a4d6e",
        },
      },
      backgroundImage: {
        "paper-texture": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        book: "4px 4px 0px 0px rgba(26,18,11,0.15), 8px 8px 0px 0px rgba(26,18,11,0.08)",
        "book-hover": "6px 6px 0px 0px rgba(26,18,11,0.2), 12px 12px 0px 0px rgba(26,18,11,0.1)",
        soft: "0 2px 20px rgba(26,18,11,0.08)",
      },
      animation: {
        "fade-up": "fadeUp 0.4s ease forwards",
        "fade-in": "fadeIn 0.3s ease forwards",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: "translateY(16px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
    },
  },
  plugins: [],
};
