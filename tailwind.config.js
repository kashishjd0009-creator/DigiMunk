/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-primary)',
        surface: 'var(--bg-surface)',
        subtle: 'var(--bg-subtle)',
        nav: 'var(--nav-bg)',
        accent: {
          DEFAULT: 'var(--accent)',
          muted: 'var(--accent-muted)',
          bg: 'var(--accent-bg)',
        },
        ink: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
        },
        line: 'var(--border)',
        cta: {
          bg: 'var(--cta-bg)',
          text: 'var(--cta-text)',
        },
        marquee: {
          text: 'var(--marquee-text)',
          dot: 'var(--marquee-dot)',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease',
      },
    },
  },
  plugins: [],
}
