import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // ── Design System — Identidade Visual Calculadora ────────────────────
      colors: {
        brand: {
          primary:   '#024C7D',
          accent:    '#00B7F2',
          pink:      '#e2498a',
        },
        surface: {
          DEFAULT: '#ffffff',
          alt:     '#f1f5f9',
          page:    '#f8fafc',
        },
        border: {
          DEFAULT: '#e2e8f0',
          muted:   '#cbd5e1',
        },
        text: {
          DEFAULT: '#0f172a',
          muted:   '#64748b',
        },
      },

      // ── Gradiente principal ───────────────────────────────────────────────
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #024C7D 0%, #00B7F2 100%)',
      },

      // ── Tipografia (base 18px para público 50+) ──────────────────────────
      fontSize: {
        base: ['18px', { lineHeight: '1.6' }],
        sm:   ['15px', { lineHeight: '1.5' }],
        lg:   ['20px', { lineHeight: '1.5' }],
        xl:   ['22px', { lineHeight: '1.4' }],
        '2xl':['26px', { lineHeight: '1.3' }],
        '3xl':['30px', { lineHeight: '1.2' }],
        '4xl':['36px', { lineHeight: '1.1' }],
      },

      // ── Border radius ─────────────────────────────────────────────────────
      borderRadius: {
        card:  '16px',
        input: '8px',
        info:  '10px',
      },

      // ── Sombras ───────────────────────────────────────────────────────────
      boxShadow: {
        card:   '0 10px 30px rgba(0,0,0,0.05)',
        'card-hover': '0 16px 40px rgba(2,76,125,0.12)',
      },

      // ── Font ─────────────────────────────────────────────────────────────
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
