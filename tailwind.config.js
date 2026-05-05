/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070711',
        panel: '#13131d',
        line: '#24243a',
        mist: '#eceaf6',
        muted: '#8f8aa8',
        accent: '#7c68f8',
        violet: '#9a7cff',
        deep: '#0b1024',
      },
      fontFamily: {
        display: ['Space Grotesk', 'Manrope', 'ui-sans-serif', 'system-ui'],
        body: ['Manrope', 'Space Grotesk', 'ui-sans-serif', 'system-ui'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 24px 90px rgba(0, 0, 0, 0.42)',
        glow: '0 0 80px rgba(124, 104, 248, 0.28)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(124,104,248,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(124,104,248,0.07) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}