import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        panel: "#F3F3F3",
        ink: "#0D0D0D",
        muted: "#9A9A9A",
        accent: {
          DEFAULT: "#93BED8",
          dark: "#7BA9C6",
          soft: "#EAF3F9",
          ink: "#4E7C99",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 24px 60px -32px rgba(12, 46, 70, 0.35)",
        float: "0 40px 80px -50px rgba(12, 46, 70, 0.45)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        fadeUp: "fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
        fadeIn: "fadeIn 0.35s ease both",
      },
    },
  },
  plugins: [],
} satisfies Config;
