/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Chakra Petch"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        void: '#0b0618',
        cosmos: '#120926',
        nebula: '#1c0f38',
        surface: 'rgba(20, 12, 42, 0.72)',
        'earth-cyan': '#38bdf8',
        'galaxy-violet': '#c084fc',
        'meteor-rose': '#f472b6',
      },
    },
  },
  plugins: [],
};
