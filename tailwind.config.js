/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: 'var(--color-deep-blue)',
        azure: 'var(--color-azure-blue)',
        'light-blue': 'var(--color-light-blue)',
        'warm-white': 'var(--color-warm-white)',
        'ms-yellow': 'var(--color-ms-yellow)',
        'ms-green': 'var(--color-ms-green)',
        'ms-red': 'var(--color-ms-red)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
      },
      fontFamily: {
        sans: ['"Segoe UI"', '"Aptos"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        subtle: 'var(--shadow-subtle)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        btn: 'var(--radius-btn)',
      },
    },
  },
  plugins: [],
};
