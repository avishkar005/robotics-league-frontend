/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#090909",
          secondary: "#111111",
          card: "#171717",
        },
        accent: {
          red: "#ff4b4b",
          blue: "#4F8DFF",
        },
      },
      fontFamily: {
        heading: ["Orbitron", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderColor: {
        soft: "rgba(255,255,255,.08)",
      },
      boxShadow: {
        glow: "0 0 25px rgba(255,75,75,.35)",
        glowBlue: "0 0 25px rgba(79,141,255,.35)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp .6s ease forwards",
      },
    },
  },
  plugins: [],
}
