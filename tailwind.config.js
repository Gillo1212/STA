// client/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8B4513",       // Brown
        secondary: "#E9BE74",     // Gold
        accent: "#E2711D",        // Orange
        dark: "#332A20",          // Dark Brown (Text)
        gray: {
          dark: "#6B6054",        // Dark Gray
          medium: "#AFA196",      // Medium Gray
          light: "#E5DDD3",       // Light Gray
        },
        light: "#F7F4F0",         // Off-White
        white: "#FFFFFF",         // White
        culture: "#FF6B6B",       // Red
        nature: "#7FB069",        // Green
        gastronomie: "#FFAA55",   // Orange
        artisanat: "#6B5CA5",     // Purple
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      borderRadius: {
        'sm': '0.25rem',     // 4px
        'md': '0.5rem',      // 8px
        'lg': '1rem',        // 16px
        'xl': '2rem',        // 32px
        'full': '9999px',    // Circle
      },
      boxShadow: {
        'sm': '0 2px 4px rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
}