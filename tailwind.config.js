/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0B0D12', 2: '#12151C', 3: '#1B1F29' },
        paper: '#EDEFF0',
        steel: '#8A8F98',
        line: 'rgba(237,239,240,0.10)',
        signal: { DEFAULT: '#3D5CFF', dim: '#161B3D' },
        hazard: '#FF5A1F',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        popIn: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '65%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
        popIn: 'popIn 0.45s cubic-bezier(.34,1.56,.64,1)',
        fadeUp: 'fadeUp 0.7s cubic-bezier(.16,1,.3,1) both',
      },
    },
  },
  plugins: [],
}
