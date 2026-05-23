import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper:      'var(--paper)',
        'paper-2':  'var(--paper-2)',
        ink:        'var(--ink)',
        'ink-2':    'var(--ink-2)',
        'ink-3':    'var(--ink-3)',
        blue:       'var(--blue)',
        'blue-deep':'var(--blue-deep)',
        teal:       'var(--teal)',
        'teal-pale':'var(--teal-pale)',
        gold:       'var(--gold)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans:    'var(--font-sans)',
      },
    },
  },
  plugins: [],
}

export default config
