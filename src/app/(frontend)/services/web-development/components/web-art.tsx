// The wordless drawings on the Web Development page: the finished wireframe in the hero, a stack of sheets for each
// build layer and one picture for each side of the platform decision (the page map's drawing lives with its state, in
// page-map.tsx). Flat strokes and fills in the system's colours, one coral accent each, no words. Decorative
// (aria-hidden). Server components; no state. The recipe is in design-system/section-playbook.md.

const LINE = {
  strokeWidth: 1.5,
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** The hero's picture: a finished page as a wireframe (nav bar, hero block with the coral button, three proof blocks, footer bar). */
export function PageWireframe() {
  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      <rect
        x="8"
        y="8"
        width="464"
        height="304"
        rx="10"
        {...LINE}
        className="fill-muted stroke-foreground/25"
      />

      {/* the navigation bar */}
      <rect
        x="24"
        y="22"
        width="432"
        height="28"
        rx="6"
        {...LINE}
        className="fill-background stroke-foreground/25"
      />
      <circle cx="42" cy="36" r="6" className="fill-foreground/30" />
      <rect x="66" y="34" width="36" height="4" rx="2" className="fill-foreground/20" />
      <rect x="110" y="34" width="28" height="4" rx="2" className="fill-foreground/20" />
      <rect x="146" y="34" width="32" height="4" rx="2" className="fill-foreground/20" />
      <rect
        x="400"
        y="29"
        width="44"
        height="14"
        rx="7"
        {...LINE}
        className="fill-none stroke-foreground/35"
      />

      {/* the hero block: headline, a line of copy, the coral button and a picture */}
      <rect
        x="24"
        y="62"
        width="432"
        height="118"
        rx="8"
        {...LINE}
        className="fill-foreground/5 stroke-foreground/25"
      />
      <rect x="44" y="84" width="200" height="10" rx="5" className="fill-foreground/35" />
      <rect x="44" y="102" width="150" height="10" rx="5" className="fill-foreground/35" />
      <rect x="44" y="124" width="210" height="5" rx="2.5" className="fill-foreground/20" />
      <rect x="44" y="134" width="170" height="5" rx="2.5" className="fill-foreground/20" />
      <rect x="44" y="148" width="88" height="22" rx="6" className="fill-primary" />
      <rect
        x="140"
        y="148"
        width="64"
        height="22"
        rx="6"
        {...LINE}
        className="fill-none stroke-foreground/35"
      />
      <rect
        x="300"
        y="78"
        width="140"
        height="86"
        rx="6"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/25"
      />
      <circle cx="338" cy="104" r="9" className="fill-foreground/15" />
      <path
        d="M310 156 L350 122 L380 148 L398 134 L430 156 Z"
        {...LINE}
        className="fill-foreground/15 stroke-foreground/30"
      />

      {/* three proof blocks */}
      {[24, 172, 320].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="192"
            width="136"
            height="60"
            rx="8"
            {...LINE}
            className="fill-background stroke-foreground/25"
          />
          <circle cx={x + 22} cy="214" r="7" className="fill-foreground/20" />
          <rect x={x + 40} y="212" width="60" height="4" rx="2" className="fill-foreground/35" />
          <rect x={x + 16} y="230" width="100" height="4" rx="2" className="fill-foreground/15" />
          <rect x={x + 16} y="239" width="72" height="4" rx="2" className="fill-foreground/15" />
        </g>
      ))}

      {/* the footer bar */}
      <rect x="24" y="264" width="432" height="34" rx="6" className="fill-foreground/10" />
      <rect x="44" y="279" width="48" height="4" rx="2" className="fill-foreground/25" />
      <rect x="104" y="279" width="36" height="4" rx="2" className="fill-foreground/25" />
      <rect x="152" y="279" width="42" height="4" rx="2" className="fill-foreground/25" />
    </svg>
  );
}

const SHEET_COUNT = 6;

function sheet(cy: number) {
  return `M80 ${cy - 13} L140 ${cy} L80 ${cy + 13} L20 ${cy} Z`;
}

/**
 * One build layer as a stack of sheets: the layer's own sheet is coral and sits on the sheets built before it, the
 * layers still to come are dashed outlines above. Layer 1 is one coral sheet; layer 6 is the full stack.
 */
export function LayerArt({ level }: { level: number }) {
  const centres = Array.from({ length: SHEET_COUNT }, (_, i) => 84 - i * 12);
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-28 w-auto"
    >
      {centres.slice(level).map((cy) => (
        <path
          key={cy}
          d={sheet(cy)}
          strokeDasharray="3 4"
          {...LINE}
          className="fill-none stroke-on-dark/25"
        />
      ))}
      {centres.slice(0, level).map((cy, index) => (
        <g key={cy}>
          <path d={sheet(cy)} className="fill-surface-dark-elevated" />
          <path
            d={sheet(cy)}
            {...LINE}
            className={
              index === level - 1
                ? 'fill-primary/20 stroke-primary'
                : 'fill-on-dark/5 stroke-on-dark/40'
            }
          />
        </g>
      ))}
    </svg>
  );
}

function Person({ x, y }: { x: number; y: number }) {
  return (
    <g className="fill-foreground/10 stroke-foreground/50">
      <circle cx={x} cy={y - 26} r="8" {...LINE} />
      <path
        d={`M${x - 15} ${y} C${x - 15} ${y - 14} ${x + 15} ${y - 14} ${x + 15} ${y} Z`}
        {...LINE}
      />
    </g>
  );
}

function Page({ children }: { children?: React.ReactNode }) {
  return (
    <g>
      <rect
        x="150"
        y="22"
        width="130"
        height="116"
        rx="8"
        {...LINE}
        className="fill-background stroke-foreground/40"
      />
      <rect x="162" y="34" width="106" height="10" rx="3" className="fill-foreground/10" />
      {children}
      <rect x="162" y="88" width="104" height="4" rx="2" className="fill-foreground/20" />
      <rect x="162" y="97" width="88" height="4" rx="2" className="fill-foreground/20" />
      <rect x="162" y="118" width="106" height="10" rx="3" className="fill-foreground/10" />
    </g>
  );
}

/** "When editing is occasional.": one person, a thin dashed line to a light page, and a coral bolt for speed. */
export function StaticArt() {
  return (
    <svg
      viewBox="0 0 320 160"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-40 w-auto"
    >
      <Person x={52} y={98} />
      <path d="M78 80 H146" strokeDasharray="3 5" {...LINE} className="stroke-foreground/35" />
      <Page>
        <rect x="162" y="56" width="84" height="7" rx="3.5" className="fill-foreground/35" />
        <rect x="162" y="68" width="60" height="7" rx="3.5" className="fill-foreground/35" />
      </Page>
      <path
        d="M284 6 L270 28 H280 L276 46 L296 20 H284 Z"
        {...LINE}
        className="fill-primary stroke-primary"
      />
    </svg>
  );
}

/** "When editing is part of the workflow.": three people all reaching the same page, one block of it edited in coral. */
export function CmsArt() {
  const people = [
    { y: 48, to: 50 },
    { y: 98, to: 80 },
    { y: 148, to: 110 },
  ];
  return (
    <svg
      viewBox="0 0 320 160"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-40 w-auto"
    >
      {people.map(({ y, to }) => (
        <g key={y}>
          <path
            d={`M72 ${y - 17} C112 ${y - 17} 108 ${to} 146 ${to}`}
            {...LINE}
            className="stroke-foreground/35"
          />
          <circle cx="146" cy={to} r="2.5" className="fill-foreground/40" />
          <Person x={44} y={y} />
        </g>
      ))}
      <Page>
        <rect
          x="156"
          y="52"
          width="98"
          height="28"
          rx="5"
          {...LINE}
          className="fill-primary/15 stroke-primary"
        />
        <rect x="164" y="58" width="80" height="7" rx="3.5" className="fill-foreground/35" />
        <rect x="164" y="69" width="56" height="7" rx="3.5" className="fill-foreground/35" />
      </Page>
    </svg>
  );
}
