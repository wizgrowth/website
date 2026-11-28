/** @type {import('tailwindcss').Config} */
import tailwindcssAnimate from 'tailwindcss-animate';

const config = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // The Claude design system's page width: about 1200px, centred (see design-system/tokens.md).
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
      screens: {
        xxs: '380px',
        xs: '480px',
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
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        display: ['var(--ff-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        ui: ['var(--ff-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--ff-body)', 'ui-serif', 'Georgia', 'serif'],
        blog: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        'blog-mono': [
          'ui-monospace',
          '"SFMono-Regular"',
          'Consolas',
          '"Liberation Mono"',
          'monospace',
        ],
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
        display: [
          'clamp(2.75rem, 4.6vw + 0.75rem, 5rem)',
          {
            lineHeight: '1.02',
            letterSpacing: '-0.035em',
          },
        ],
        'display-s': [
          'clamp(2.25rem, 3.2vw + 0.75rem, 3.5rem)',
          {
            lineHeight: '1.04',
            letterSpacing: '-0.035em',
          },
        ],
        section: [
          'clamp(2rem, 2.6vw + 0.9rem, 3.25rem)',
          {
            lineHeight: '1.04',
            letterSpacing: '-0.035em',
          },
        ],
        title: [
          'clamp(1.25rem, 0.6vw + 1rem, 1.5rem)',
          {
            lineHeight: '1.2',
            letterSpacing: '-0.02em',
          },
        ],
        lead: [
          'clamp(1.125rem, 0.4vw + 1rem, 1.375rem)',
          {
            lineHeight: '1.5',
          },
        ],
        figure: [
          'clamp(3rem, 5vw + 1rem, 5.5rem)',
          {
            lineHeight: '1',
            letterSpacing: '-0.04em',
          },
        ],
      },
      boxShadow: {
        card: '0 1px 2px oklch(18% 0.005 95 / 0.06), 0 24px 48px -24px oklch(18% 0.005 95 / 0.28)',
        float: '0 1px 2px oklch(18% 0.005 95 / 0.08), 0 40px 80px -32px oklch(18% 0.005 95 / 0.42)',
      },
      backgroundImage: {
        'wash-lime':
          'radial-gradient(80% 90% at 88% 12%, oklch(93.5% 0.085 126), transparent 70%), radial-gradient(70% 80% at 6% 100%, oklch(90.5% 0.035 72), transparent 66%)',
        'wash-sand':
          'radial-gradient(85% 85% at 92% 92%, oklch(90.5% 0.035 72), transparent 66%), radial-gradient(70% 70% at 4% 4%, oklch(95.5% 0.012 230), transparent 62%)',
        'wash-mist':
          'radial-gradient(80% 90% at 12% 10%, oklch(95.5% 0.012 230), transparent 68%), radial-gradient(70% 80% at 96% 100%, oklch(90.5% 0.035 72), transparent 66%)',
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
        settle: {
          from: {
            transform: 'scale(1.05)',
          },
          to: {
            transform: 'scale(1)',
          },
        },
        'drop-item': {
          from: {
            opacity: '0',
            transform: 'translateY(0.5rem)',
          },
          to: {
            opacity: '1',
            transform: 'none',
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
        settle: 'settle 4.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'drop-item': 'drop-item 420ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        // Constant speed (linear), 300ms, both ways: an item opening and another closing move together.
        'accordion-down': 'accordion-down 0.3s linear',
        'accordion-up': 'accordion-up 0.3s linear',
        'accordion-rows-down': 'accordion-rows-down 0.3s linear',
        'accordion-rows-up': 'accordion-rows-up 0.3s linear',
      },
      spacing: {
        30: '7.5rem',
      },
      colors: {
        paper: {
          2: 'oklch(96.4% 0.007 90)',
          3: 'oklch(93.6% 0.009 88)',
          DEFAULT: 'oklch(98.4% 0.004 95)',
        },
        // `surface` keeps its old value as DEFAULT (the pages not yet on the Claude system use it);
        // the rest are the Claude design system's surfaces.
        surface: {
          DEFAULT: 'oklch(99.7% 0.002 95)',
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
        ink: {
          2: 'oklch(33% 0.006 95)',
          DEFAULT: 'oklch(18% 0.005 95)',
        },
        subtle: 'oklch(47% 0.008 95)',
        rule: {
          DEFAULT: 'oklch(89% 0.006 95)',
          strong: 'oklch(78% 0.008 95)',
        },
        lime: {
          DEFAULT: 'oklch(91.6% 0.177 126)',
          deep: 'oklch(45% 0.12 136)',
        },
        field: {
          base: 'oklch(95.8% 0.012 95)',
        },
        fail: 'oklch(50% 0.17 27)',
        'primary-100': '#f2f7f6',
        'primary-200': '#E9F4F1',
        'primary-300': '#365951',
        'primary-400': '#0A6951',
        'primary-500': '#182D27',
        'primary-600': '#F8FAFA',
        'primary-700': '#E6F4F1',
        background: 'hsl(var(--background))',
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
        control: '4px',
        card: '10px',
        media: '6px',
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
