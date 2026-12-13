/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        charcoal: "#0B0E14",
        surface: "#111621",
        cerulean: {
          DEFAULT: "#00A6D6",
          deep: "#007BA7",
          soft: "#38BDF8",
        },
        neonrose: {
          DEFAULT: "#FF2D75",
          soft: "#FF4F8B",
        },
        ink: {
          primary: "#F8FAFC",
          secondary: "#A7B0BE",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
