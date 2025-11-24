/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6', // Royal Blue - High Contrast
        secondary: '#64748B', // Slate 500 - Accent
        dark: '#0F172A', // Slate 900 - Deep Dark Background
        light: '#F8FAFC', // Slate 50 - Crisp Light Background
        surfaceDark: '#1E293B', // Slate 800 - Dark Cards
        surfaceLight: '#FFFFFF', // White - Light Cards
        textDark: '#F1F5F9', // Slate 100 - Text on Dark
        textLight: '#1E293B', // Slate 800 - Text on Light
        glassDark: 'rgba(15, 23, 42, 0.8)', // Dark Glass
        glassLight: 'rgba(255, 255, 255, 0.8)', // Light Glass
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        card: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        glow: '0 0 15px rgba(59, 130, 246, 0.5)', // Blue Glow
      }
    },
  },
  plugins: [],
}
