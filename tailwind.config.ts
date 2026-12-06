import type { Config } from 'tailwindcss';

const v = (n: string) => `var(--${n})`;
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: v('bg'), surface: v('s'), surface2: v('s2'), ink: v('t'), muted: v('m'), accent: v('a'), soft: v('al'), line: v('b') },
      fontFamily: { sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 6px 24px rgba(20,22,26,.07)' },
      keyframes: {
        in: { from: { opacity: '0', transform: 'translateY(6px)' }, to: { opacity: '1', transform: 'none' } },
        shimmer: { to: { backgroundPosition: '-200% 0' } },
      },
      animation: { in: 'in .3s ease', shimmer: 'shimmer 1.2s infinite' },
    },
  },
  plugins: [],
};
export default config;
