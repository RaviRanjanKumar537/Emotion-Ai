/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f172a", // Dark futuristic background
        primary: "#3b82f6",    // Neon blue
        secondary: "#10b981",  // Emerald green
        accent: "#8b5cf6",     // Purple
      },
    },
  },
  plugins: [],
}
