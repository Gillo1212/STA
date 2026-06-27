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
        primary: {
          DEFAULT: "#8B4513",     // Brun terre
          light: "#A85D2B",
          dark: "#6E370F",
        },
        secondary: {
          DEFAULT: "#E9BE74",     // Or sable
          light: "#F2D49B",
          dark: "#D9A64E",
        },
        accent: "#E2711D",        // Orange coucher de soleil
        dark: "#332A20",          // Brun foncé (texte)
        gray: {
          dark: "#6B6054",
          medium: "#AFA196",
          light: "#E5DDD3",
        },
        light: "#F7F4F0",         // Blanc cassé
        culture: "#FF6B6B",       // Rouge
        nature: "#7FB069",        // Vert
        gastronomie: "#FFAA55",   // Orange
        artisanat: "#6B5CA5",     // Violet
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        heading: ['"Playfair Display"', 'Montserrat', 'serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        '2xs': '0.6875rem',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      maxWidth: {
        '8xl': '90rem',
        prose: '70ch',
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 2px 8px rgba(51, 42, 32, 0.06)',
        'md': '0 8px 24px rgba(51, 42, 32, 0.08)',
        'lg': '0 16px 40px rgba(51, 42, 32, 0.10)',
        'xl': '0 28px 60px rgba(51, 42, 32, 0.14)',
        'glow': '0 10px 40px -10px rgba(139, 69, 19, 0.5)',
        'glow-gold': '0 10px 40px -8px rgba(233, 190, 116, 0.6)',
        'inner-soft': 'inset 0 1px 2px rgba(51, 42, 32, 0.06)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #8B4513 0%, #A85D2B 50%, #E2711D 100%)',
        'gradient-gold': 'linear-gradient(135deg, #E9BE74 0%, #F2D49B 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #6E370F 0%, #8B4513 35%, #E2711D 100%)',
        'gradient-dark': 'linear-gradient(180deg, rgba(51,42,32,0) 0%, rgba(51,42,32,0.6) 55%, rgba(51,42,32,0.95) 100%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          '0%': { opacity: '0', transform: 'translateY(-24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' },
        },
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out both',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-down': 'fade-down 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scale-in 0.5s ease-out both',
        'float': 'float 6s ease-in-out infinite',
        'gradient-pan': 'gradient-pan 8s ease infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
