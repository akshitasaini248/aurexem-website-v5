/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          black: '#050507',
          gray: '#0d0d12',
          card: '#111118',
          border: '#1f1f2a',
        },
        accent: {
          blue: '#4f7bff',
          purple: '#9b5cff',
        },
        light: {
          bg: '#f6f6f9',
          card: '#ffffff',
          border: '#e7e7ee',
          text: '#0d0d12',
          muted: '#5b5b68',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #4f7bff 0%, #9b5cff 100%)',
        'gradient-radial': 'radial-gradient(circle at 50% 0%, rgba(79,123,255,0.15), transparent 60%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
