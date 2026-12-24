/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f4f4f1',
        paperAlt: '#ebebe7',
        ink: '#0b0b0d',
        /* Darkened from #6b6b73. The old value measured 4.42:1 against
         * paperAlt (the Services/Tech hover background), which fails WCAG AA
         * for body text. This is 6.01:1 on paper and 5.54:1 on paperAlt. */
        muted: '#5c5c64',
        line: '#e2e2dd',
        accent: '#3d2ef5',
        accent2: '#00d4a0',
        /* accent2 is 1.74:1 on paper — fine for a dot, unreadable as text.
         * Anything that spells words uses this instead: 4.84:1. */
        accent2Text: '#007a5c',
        /* Mockup browser chrome. The old #9a9aa2 was 2.45:1 on #f0f0ed. */
        chrome: '#6e6e77',
        /* Flow-line redesign palette */
        sun: '#FFC21A',
        coal: '#141414',
        cream: '#faf9f6',
        cream2: '#f5f4f0',
        rule: '#eeece6',
      },
      fontFamily: {
        /* Flow-line redesign: Heebo for text, Poppins for headings and the
         * logo, Caveat for the handwritten notes. */
        sans: ['Heebo', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Heebo', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        shell: '1500px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.16,1,.3,1)',
      },
      animation: {
        spin: 'spin 1s linear infinite',
        tick: 'tick 34s linear infinite',
        /* No pulseDot here any more: `animate-pulseDot` is defined in
         * index.css, where it can use a ::after ring on transform and opacity
         * instead of animating box-shadow on the main thread. */
        cellIn: 'cellIn .5s cubic-bezier(.16,1,.3,1) both',
        popIn: 'popIn .5s cubic-bezier(.16,1,.3,1) both',
        checkDraw: 'checkDraw .6s cubic-bezier(.16,1,.3,1) .15s both',
        /* Project gallery. thumbProgress is both the countdown a visitor
         * sees and the clock the gallery runs on: its animationend is what
         * advances to the next screenshot, so there is no second timer in
         * JavaScript that could drift away from the bar on screen. Linear
         * because a progress bar that eases is lying about the time left. */
        thumbProgress: 'thumbProgress 5s linear',
        captionIn: 'captionIn .45s cubic-bezier(.16,1,.3,1) both',
        /* Cost estimator (/estimate): the result card's arrival. */
        sparkle: 'sparkle .9s cubic-bezier(.16,1,.3,1) both',
        stepIn: 'stepIn .5s cubic-bezier(.16,1,.3,1) both',
      },
      keyframes: {
        tick: {
          to: { transform: 'translateX(-50%)' },
        },
        cellIn: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'none' },
        },
        popIn: {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        checkDraw: {
          to: { strokeDashoffset: '0' },
        },
        thumbProgress: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        captionIn: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'none' },
        },
        sparkle: {
          '0%': { opacity: '0', transform: 'translate(-50%,-50%) scale(0) rotate(0deg)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1) rotate(var(--r))' },
        },
        stepIn: {
          from: { opacity: '0', transform: 'translateX(var(--from, 16px))' },
          to: { opacity: '1', transform: 'none' },
        },
      },
    },
  },
  plugins: [],
};
