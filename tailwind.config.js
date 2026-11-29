/** @type {import('tailwindcss').Config} */
import tailwindcssAnimate from 'tailwindcss-animate';

const config = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // The values behind the tokens named in DESIGN.md (the root of the repo): every colour, text style,
      // font, radius and animation here has a row there with its role. `node scripts/check-tokens.mjs`
      // (part of `yarn verify`) fails when the two lists differ.
      //
      // The Claude design system's page width: about 1200px, centred.
      container: {
        center: true,
        padding: { DEFAULT: '1rem', md: '1.5rem' },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1200px',
          '2xl': '1200px',
        },
      },
      fontFamily: {
        // The Claude design system: a serif for display headings, a sans for everything else.
        // --ff-sans and --ff-body are set by next/font on <body> (Inter and Newsreader).
        sans: [
          'var(--ff-sans)',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        serif: ['var(--ff-body)', 'Garamond', '"Times New Roman"', 'serif'],
      },
      fontSize: {
        // The Claude type scale (https://getdesign.md/claude/design-md). Display is the serif at weight 400,
        // never bold. These are the PHONE sizes (below 768px); the reference's sizes (64 / 48 / 36 / 28) are
        // applied from 768px up by the plugin at the bottom of this file. Only these exact steps exist: no
        // fluid in-between sizes. The reference gives a phone figure only for the h1 (64 to 32); the others
        // step down one notch (48 to 36, 36 to 28) and display-sm (28) stays.
        'display-xl': ['2rem', { lineHeight: '1.05', letterSpacing: '-1.5px' }],
        'display-lg': ['2.25rem', { lineHeight: '1.1', letterSpacing: '-1px' }],
        'display-md': ['1.75rem', { lineHeight: '1.15', letterSpacing: '-0.5px' }],
        'display-sm': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.3px' }],
        'title-lg': ['1.375rem', { lineHeight: '1.3', fontWeight: '500' }],
        'nav-link': ['0.875rem', { lineHeight: '1.4', fontWeight: '500' }],
        'title-md': ['1.125rem', { lineHeight: '1.4', fontWeight: '500' }],
        'title-sm': ['1rem', { lineHeight: '1.4', fontWeight: '500' }],
        'body-md': ['1rem', { lineHeight: '1.55' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55' }],
        caption: ['0.8125rem', { lineHeight: '1.4', fontWeight: '500' }],
        'caption-uppercase': [
          '0.75rem',
          { lineHeight: '1.4', letterSpacing: '1.5px', fontWeight: '500' },
        ],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        rise: {
          from: {
            opacity: '0',
            transform: 'translateY(0.75rem)',
          },
          to: {
            opacity: '1',
            transform: 'none',
          },
        },
        fade: {
          from: {
            opacity: '0',
          },
          to: {
            opacity: '1',
          },
        },
        grow: {
          from: {
            transform: 'scaleX(0)',
          },
          to: {
            transform: 'scaleX(1)',
          },
        },
        // For an accordion whose answers stay in the DOM (forceMount): animate the grid row between 0fr and 1fr,
        // so no measured pixel height is needed (Radix measures once at load, while the answer is collapsed).
        'accordion-rows-down': {
          from: { gridTemplateRows: '0fr', visibility: 'visible' },
          to: { gridTemplateRows: '1fr', visibility: 'visible' },
        },
        'accordion-rows-up': {
          from: { gridTemplateRows: '1fr', visibility: 'visible' },
          to: { gridTemplateRows: '0fr', visibility: 'visible' },
        },
        'accordion-down': {
          from: { height: '0', visibility: 'visible' },
          to: { height: 'var(--radix-accordion-content-height)', visibility: 'visible' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)', visibility: 'visible' },
          to: { height: '0', visibility: 'visible' },
        },
      },
      animation: {
        rise: 'rise 420ms cubic-bezier(0.16, 1, 0.3, 1) both',
        fade: 'fade 420ms cubic-bezier(0.16, 1, 0.3, 1) both',
        grow: 'grow 420ms cubic-bezier(0.16, 1, 0.3, 1) both',
        // Constant speed (linear), 300ms, both ways: an item opening and another closing move together.
        'accordion-down': 'accordion-down 0.3s linear',
        'accordion-up': 'accordion-up 0.3s linear',
        'accordion-rows-down': 'accordion-rows-down 0.3s linear',
        'accordion-rows-up': 'accordion-rows-up 0.3s linear',
      },
      colors: {
        // The Claude design system's surfaces.
        surface: {
          soft: 'hsl(var(--surface-soft))',
          card: 'hsl(var(--surface-card))',
          cream: 'hsl(var(--surface-cream-strong))',
          dark: 'hsl(var(--surface-dark))',
          'dark-elevated': 'hsl(var(--surface-dark-elevated))',
          'dark-soft': 'hsl(var(--surface-dark-soft))',
        },
        // Claude design system text and lines (the semantic shadcn names below cover the rest).
        canvas: 'hsl(var(--canvas))',
        hairline: { DEFAULT: 'hsl(var(--hairline))', soft: 'hsl(var(--hairline-soft))' },
        body: { DEFAULT: 'hsl(var(--body))', strong: 'hsl(var(--body-strong))' },
        faint: 'hsl(var(--faint))',
        'on-dark': { DEFAULT: 'hsl(var(--on-dark))', soft: 'hsl(var(--on-dark-soft))' },
        teal: 'hsl(var(--accent-teal))',
        amber: 'hsl(var(--accent-amber))',
        success: 'hsl(var(--success))',
        warning: 'hsl(var(--warning))',
        background:'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          active: 'hsl(var(--primary-active))',
          disabled: 'hsl(var(--primary-disabled))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        // Claude design system radii: 4 / 6 / 8 (buttons, inputs) / 12 (cards) / 16 (hero art).
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
    // The reference's display sizes, from 768px up (the tokens above are the phone sizes).
    function displaySizes({ addUtilities }) {
      addUtilities({
        '@media (min-width: 768px)': {
          '.text-display-xl': { fontSize: '4rem' },
          '.text-display-lg': { fontSize: '3rem' },
          '.text-display-md': { fontSize: '2.25rem' },
        },
      });
    },
  ],
};

export default config;
