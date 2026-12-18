/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Royal blue from the NextGen crest (#1e40af is the existing brand blue).
        brand: {
          50: "#eff4ff",
          100: "#dbe5fe",
          200: "#bfd1fe",
          300: "#93b2fd",
          400: "#6089fa",
          500: "#3b63f6",
          600: "#2547eb",
          700: "#1d39d8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
        // Gold from the crest's shield.
        gold: {
          50: "#fff8e6",
          100: "#ffefc2",
          200: "#ffe28a",
          300: "#ffd25c",
          400: "#f6b100",
          500: "#dc9c00",
          600: "#b07c00",
        },
        // Red from the crest's stars — accent only.
        star: "#e30613",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
