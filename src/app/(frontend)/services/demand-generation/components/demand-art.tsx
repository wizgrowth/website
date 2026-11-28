// The wordless drawings on the Demand Generation page: the funnel in the hero card, one station for each of the five
// funnel-review questions (on cream) and one for each state of the control room (on dark). Flat strokes and fills in
// the system's colours with one coral accent each, no words. Decorative (aria-hidden). Server components; no state.
// The recipe is in design-system/section-playbook.md.

import { cn } from '@/lib/utils';

const LINE = {
  strokeWidth: 1.5,
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

type ArtProps = { className?: string };

/** The hero's picture: three streams (Google, Meta, LinkedIn) into a funnel that narrows to one coral output; a dashed branch drops out. */
export function FunnelArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 480 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn('h-auto w-full', className)}
    >
      <path
        d="M40 52H440L270 120V160H210V120Z"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path d="M100 76H380M155 98H325" {...LINE} className="stroke-foreground/25" />
      <path
        d="M80 0V20C80 40 110 44 124 64M240 0V90M400 0V20C400 40 370 44 356 64"
        {...LINE}
        className="stroke-primary/60"
      />
      <path
        d="M121 84C100 104 84 128 78 160"
        strokeDasharray="4 5"
        {...LINE}
        className="stroke-foreground/40"
      />
      <path d="M72 164l12 12M84 164l-12 12" {...LINE} className="stroke-foreground/50" />
      <path d="M240 160V172C240 186 300 176 394 176" {...LINE} className="stroke-primary" />
      <circle cx="400" cy="176" r="6" className="fill-primary" />
    </svg>
  );
}

/** "Who sees it?": an eye. */
export function MediaArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M6 32C14 18 24 12 32 12S50 18 58 32C50 46 40 52 32 52S14 46 6 32Z"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <circle cx="32" cy="32" r="11" {...LINE} className="fill-background stroke-foreground/50" />
      <circle cx="32" cy="32" r="5" className="fill-primary" />
    </svg>
  );
}

/** "Who responds?": a button and the cursor that presses it. */
export function ClickArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
      <rect
        x="6"
        y="16"
        width="42"
        height="24"
        rx="6"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path d="M15 28h22" {...LINE} className="stroke-foreground/30" />
      <path d="M36 28v26l6-5 4 9 5-2-4-9h8Z" {...LINE} className="fill-primary stroke-primary" />
    </svg>
  );
}

/** "Who continues?": a landing page with a form button. */
export function PageArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
      <rect
        x="8"
        y="10"
        width="48"
        height="44"
        rx="5"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path d="M8 21h48" {...LINE} className="stroke-foreground/30" />
      <path d="M16 30h26M16 36h18" {...LINE} className="stroke-foreground/30" />
      <rect x="16" y="43" width="18" height="6" rx="3" className="fill-primary" />
    </svg>
  );
}

/** "What did it cost?": a person, and the coin a lead costs. */
export function LeadArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
      <circle cx="27" cy="20" r="9" {...LINE} className="fill-foreground/10 stroke-foreground/50" />
      <path
        d="M9 54c0-12 8-18 18-18s18 6 18 18Z"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <circle cx="47" cy="44" r="11" {...LINE} className="fill-background stroke-primary" />
      <circle cx="47" cy="44" r="4" className="fill-primary" />
    </svg>
  );
}

/** "What was it worth?": a stack of coins, the top one coral. */
export function PipelineArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
      <rect
        x="12"
        y="44"
        width="40"
        height="10"
        rx="5"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <rect
        x="12"
        y="32"
        width="40"
        height="10"
        rx="5"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <rect
        x="12"
        y="20"
        width="40"
        height="10"
        rx="5"
        {...LINE}
        className="fill-primary/25 stroke-primary"
      />
      <path d="M32 8v6M27 11l5-5 5 5" {...LINE} className="stroke-foreground/50" />
    </svg>
  );
}

/** "Test": a flask with a coral liquid and bubbles rising in it. */
export function TestArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 160 96"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M62 8h36M70 8v26L47 72c-4 8 0 14 8 14h50c8 0 12-6 8-14L90 34V8"
        {...LINE}
        className="fill-on-dark/10 stroke-on-dark/50"
      />
      <path
        d="M53 62H107L113 72C117 80 113 86 105 86H55C47 86 43 80 47 72Z"
        {...LINE}
        className="fill-primary/30 stroke-primary"
      />
      <circle cx="75" cy="50" r="3" {...LINE} className="stroke-on-dark/50" />
      <circle cx="86" cy="44" r="2" {...LINE} className="stroke-on-dark/50" />
      <circle cx="90" cy="54" r="2.5" {...LINE} className="stroke-on-dark/50" />
    </svg>
  );
}

/** "Kill": a campaign row with a coral line struck through it. */
export function KillArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 160 96"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect
        x="16"
        y="24"
        width="128"
        height="48"
        rx="10"
        {...LINE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <circle cx="40" cy="48" r="9" {...LINE} className="stroke-on-dark/40" />
      <path d="M60 42h64M60 54h38" {...LINE} className="stroke-on-dark/40" />
      <path d="M8 82L152 14" {...LINE} className="stroke-primary" />
    </svg>
  );
}

/** "Scale": four bars rising, the last one coral. */
export function ScaleArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 160 96"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M16 86h128" {...LINE} className="stroke-on-dark/25" />
      <rect
        x="28"
        y="62"
        width="20"
        height="24"
        rx="3"
        {...LINE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <rect
        x="56"
        y="48"
        width="20"
        height="38"
        rx="3"
        {...LINE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <rect
        x="84"
        y="32"
        width="20"
        height="54"
        rx="3"
        {...LINE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <rect
        x="112"
        y="12"
        width="20"
        height="74"
        rx="3"
        {...LINE}
        className="fill-primary/30 stroke-primary"
      />
    </svg>
  );
}
