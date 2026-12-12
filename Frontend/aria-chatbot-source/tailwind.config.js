/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  safelist: [
    'bg-blush-50', 'text-blush-500', 'bg-blush-500',
    'bg-plum-50', 'text-plum-500', 'bg-plum-500',
    'bg-amber-50', 'text-amber-500', 'bg-amber-500',
    'bg-emerald-50', 'text-emerald-500', 'bg-emerald-500',
    'bg-sky-50', 'text-sky-500', 'bg-sky-500',
    'bg-rose-50', 'text-rose-500', 'bg-rose-500',
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50:'#fff5f8',100:'#ffe8f0',200:'#ffd0e1',300:'#ffa8c6',400:'#ff7aa8',
          500:'#f7548c',600:'#e33a75',700:'#c02a5f',800:'#9e2450',900:'#842145'
        },
        plum: {
          50:'#f7f4fb',100:'#efe8f7',200:'#e0d3f0',300:'#c9b0e4',400:'#ad86d4',
          500:'#9363c2',600:'#7d4aab',700:'#683c8d',800:'#573374',900:'#482b5f'
        },
        cream: '#fffaf7',
        ink: '#2b1f2e',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(147,99,194,0.25)',
        glow: '0 0 40px -8px rgba(247,84,140,0.45)',
        card: '0 4px 24px -8px rgba(43,31,46,0.10)',
      },
      borderRadius: { '4xl': '2rem' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-24px) rotate(6deg)' } },
        floatSlow: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(20px,-30px) scale(1.08)' } },
        blob: { '0%,100%': { borderRadius: '42% 58% 63% 37% / 41% 44% 56% 59%' }, '50%': { borderRadius: '58% 42% 38% 62% / 56% 61% 39% 44%' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseRing: { '0%': { transform: 'scale(0.9)', opacity: '0.7' }, '70%': { transform: 'scale(1.4)', opacity: '0' }, '100%': { opacity: '0' } },
        gradientShift: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        floatSlow: 'floatSlow 14s ease-in-out infinite',
        blob: 'blob 18s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        pulseRing: 'pulseRing 2s cubic-bezier(0.4,0,0.6,1) infinite',
        gradientShift: 'gradientShift 12s ease infinite',
      },
    },
  },
  plugins: [],
}
