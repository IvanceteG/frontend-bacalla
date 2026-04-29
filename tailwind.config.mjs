/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50:  "#f0f7fb",
          100: "#dbeaf3",
          200: "#b8d6e8",
          300: "#8bbad7",
          400: "#5896c0",
          500: "#3577a6",
          600: "#275d88",
          700: "#1f4970",
          800: "#1a3a5c",
          900: "#15304b",
          950: "#0c1e30",
        },
        sand: {
          50:  "#fdfaf3",
          100: "#f8f0dc",
          200: "#f0deb6",
          300: "#e6c585",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        serif: ["Georgia", "Cambria", "serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(12, 30, 48, 0.08)",
        card: "0 4px 20px rgba(12, 30, 48, 0.06)",
      },
    },
  },
  plugins: [],
};
