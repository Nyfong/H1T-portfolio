/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Usage anywhere: bg-arena-void, text-arena-amber, border-arena-cyan/40, etc.
        // Values are read from the CSS variables in theme.css — edit values there, not here.
        arena: {
          void: 'rgb(var(--color-void) / <alpha-value>)',
          console: 'rgb(var(--color-console) / <alpha-value>)',
          panel: 'rgb(var(--color-panel) / <alpha-value>)',
          panelHover: 'rgb(var(--color-panel-hover) / <alpha-value>)',
          ink: 'rgb(var(--color-ink) / <alpha-value>)',
          body: 'rgb(var(--color-body) / <alpha-value>)',
          dim: 'rgb(var(--color-dim) / <alpha-value>)',
          amber: 'rgb(var(--color-amber) / <alpha-value>)',
          cyan: 'rgb(var(--color-cyan) / <alpha-value>)',
          alert: 'rgb(var(--color-alert) / <alpha-value>)',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SF Mono', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}