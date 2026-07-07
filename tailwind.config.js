/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#050816',
          deep: '#02040F',
          black: '#000000',
        },
        neon: {
          blue: '#2E6BFF',
          cyan: '#33F6FF',
          purple: '#A855F7',
          violet: '#7C3AED',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body: ['"Rajdhani"', 'sans-serif'],
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(rgba(51,246,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(51,246,255,0.06) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at center, rgba(51,246,255,0.15), transparent 70%)',
      },
      boxShadow: {
        neon: '0 0 20px rgba(51,246,255,0.35), 0 0 40px rgba(124,58,237,0.25)',
        'neon-sm': '0 0 10px rgba(51,246,255,0.4)',
        'neon-purple': '0 0 20px rgba(168,85,247,0.4)',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 0.6, filter: 'brightness(1)' },
          '50%': { opacity: 1, filter: 'brightness(1.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        scanline: 'scanline 3s linear infinite',
        gradientShift: 'gradientShift 8s ease infinite',
      },
    },
  },
  plugins: [],
}
