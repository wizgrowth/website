// The wordless drawings on the Contact page, all on dark surfaces: a chat for the WhatsApp tile and one small
// drawing for each step of the growth call. Flat strokes and fills in cream at low strength with one coral
// accent each, no words. Decorative (aria-hidden). Server components; no state. The recipe is in
// design-system/section-playbook.md.

const STROKE = 1.5;

/** "WhatsApp": a message sent, an answer coming back, someone typing. The reply is coral. */
export function ChatArt() {
  return (
    <svg
      viewBox="14 18 292 176"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="size-full max-h-[220px] max-w-[340px]"
    >
      <path
        d="M30 20H172A14 14 0 0 1 186 34V62A14 14 0 0 1 172 76H16V34A14 14 0 0 1 30 20Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-on-dark/10 stroke-on-dark/30"
      />
      <path
        d="M32 40h110M32 56h70"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/40"
      />
      <path
        d="M148 96H290A14 14 0 0 1 304 110V152H148A14 14 0 0 1 134 138V110A14 14 0 0 1 148 96Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M150 116h120M150 132h74"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-primary"
      />
      <rect
        x="16"
        y="164"
        width="64"
        height="28"
        rx="14"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/30"
      />
      <circle cx="34" cy="178" r="3.5" className="fill-on-dark/40" />
      <circle cx="48" cy="178" r="3.5" className="fill-on-dark/40" />
      <circle cx="62" cy="178" r="3.5" className="fill-primary" />
    </svg>
  );
}

/** "We look at your numbers": a few bars, one under a magnifying glass. */
export function NumbersArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <path
        d="M14 84h132"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/30"
      />
      <rect
        x="22"
        y="58"
        width="16"
        height="26"
        rx="3"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <rect
        x="46"
        y="42"
        width="16"
        height="42"
        rx="3"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <rect
        x="70"
        y="50"
        width="16"
        height="34"
        rx="3"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <circle
        cx="108"
        cy="42"
        r="20"
        strokeWidth={STROKE}
        className="fill-primary/20 stroke-primary"
      />
      <path d="M123 57l16 16" strokeWidth="3" strokeLinecap="round" className="stroke-primary" />
    </svg>
  );
}

/** "You get our honest read": a short list, the first thing to fix ticked in coral. */
export function ReadArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <circle
        cx="38"
        cy="24"
        r="9"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M33 24l4 4 8-8"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
      <path
        d="M56 24h72"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/60"
      />
      <circle cx="38" cy="50" r="9" strokeWidth={STROKE} className="stroke-on-dark/40" />
      <path
        d="M56 50h54"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/30"
      />
      <circle cx="38" cy="76" r="9" strokeWidth={STROKE} className="stroke-on-dark/40" />
      <path
        d="M56 76h64"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/30"
      />
    </svg>
  );
}

/** "Scope in writing, or a straight no": a page with lines and a coral signature. */
export function ScopeArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <rect
        x="44"
        y="8"
        width="72"
        height="84"
        rx="8"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <path
        d="M58 28h44M58 42h44M58 56h28"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/30"
      />
      <path
        d="M58 78q6-12 12 0t12 0 12 0"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </svg>
  );
}
