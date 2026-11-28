import type { ReactElement, SVGProps } from 'react';
import type { DeskKey } from '../constants/content';

// The wordless drawings on the Content Marketing page: one for each step of the editorial desk (on the cream paper)
// and one for each kind of piece in a month (on the rhythm tiles). Flat strokes and fills in the system's colours with
// one coral accent each, no words. Decorative (aria-hidden). Server components; no state. The recipe is in
// design-system/section-playbook.md.

const LINE = {
  strokeWidth: 1.5,
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const SOFT = 'fill-foreground/10 stroke-foreground/40';
const FAINT = 'stroke-foreground/25';
const CORAL = 'fill-primary/25 stroke-primary';

function Art({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-full w-auto max-w-full"
      {...props}
    >
      {children}
    </svg>
  );
}

/** "Question": a lens over the questions people ask. */
function QuestionArt() {
  return (
    <Art>
      <rect x="20" y="14" width="72" height="18" rx="9" {...LINE} className={SOFT} />
      <rect x="40" y="40" width="88" height="18" rx="9" {...LINE} className={SOFT} />
      <rect x="20" y="66" width="64" height="18" rx="9" {...LINE} className={SOFT} />
      <path d="M32 23h32M52 49h48M32 75h28" {...LINE} className={FAINT} />
      <circle cx="112" cy="60" r="22" {...LINE} className={CORAL} />
      <path d="M128 76l16 16" {...LINE} className="stroke-primary" />
    </Art>
  );
}

/** "Angle": the average answer runs straight on; ours leaves it at a sharper angle. */
function AngleArt() {
  return (
    <Art>
      <path d="M36 78L136 40L124 14Z" className="fill-primary/10" />
      <path d="M24 78h116" {...LINE} className="stroke-foreground/40" />
      <path d="M36 78L136 40" {...LINE} strokeDasharray="3 5" className={FAINT} />
      <path d="M36 78L124 14" {...LINE} className="stroke-primary" />
      <path d="M64 78A28 28 0 0 0 58.65 61.54" {...LINE} className="stroke-primary" />
      <circle cx="36" cy="78" r="3" className="fill-foreground/50" />
      <circle cx="124" cy="14" r="4" className="fill-primary" />
    </Art>
  );
}

/** "Evidence": sources stacked, a bookmark on the top one, and a little data beside them. */
function EvidenceArt() {
  return (
    <Art>
      <rect x="40" y="30" width="64" height="52" rx="3" {...LINE} className={SOFT} />
      <rect
        x="32"
        y="22"
        width="64"
        height="52"
        rx="3"
        {...LINE}
        className="fill-card stroke-foreground/40"
      />
      <rect
        x="24"
        y="14"
        width="64"
        height="52"
        rx="3"
        {...LINE}
        className="fill-background stroke-foreground/50"
      />
      <path d="M34 36h30M34 46h40M34 56h24" {...LINE} className={FAINT} />
      <path d="M70 14v18l6-5 6 5V14" {...LINE} className={CORAL} />
      <rect x="112" y="60" width="10" height="22" rx="2" {...LINE} className={SOFT} />
      <rect x="126" y="46" width="10" height="36" rx="2" {...LINE} className={SOFT} />
      <rect x="140" y="34" width="10" height="48" rx="2" {...LINE} className={SOFT} />
    </Art>
  );
}

/** "Draft": the answer first, in coral, then the depth, each line narrower than the one before. */
function DraftArt() {
  return (
    <Art>
      <rect x="20" y="12" width="120" height="16" rx="3" {...LINE} className={CORAL} />
      <rect x="30" y="36" width="100" height="12" rx="3" {...LINE} className={SOFT} />
      <rect x="40" y="54" width="80" height="12" rx="3" {...LINE} className={SOFT} />
      <rect x="50" y="72" width="60" height="12" rx="3" {...LINE} className={SOFT} />
      <path d="M148 36h4v48h-4" {...LINE} className={FAINT} />
    </Art>
  );
}

/** "Edit": lines of text, and the one that sounds borrowed struck through. */
function EditArt() {
  return (
    <Art>
      <rect x="24" y="14" width="112" height="8" rx="4" {...LINE} className={SOFT} />
      <rect x="24" y="30" width="96" height="8" rx="4" {...LINE} className={SOFT} />
      <rect
        x="24"
        y="46"
        width="104"
        height="8"
        rx="4"
        {...LINE}
        strokeDasharray="3 4"
        className={FAINT}
      />
      <path d="M16 50h128" {...LINE} className="stroke-primary" />
      <rect x="24" y="62" width="88" height="8" rx="4" {...LINE} className={SOFT} />
      <rect x="24" y="78" width="64" height="8" rx="4" {...LINE} className={SOFT} />
    </Art>
  );
}

/** "Refresh": a page that already works, going round again. */
function RefreshArt() {
  return (
    <Art>
      <rect x="58" y="24" width="44" height="52" rx="3" {...LINE} className={SOFT} />
      <path d="M66 38h28M66 48h28M66 58h18" {...LINE} className={FAINT} />
      <path d="M45.36 30A40 40 0 0 1 114.64 30" {...LINE} className="stroke-primary" />
      <path d="M115.4 21L114.64 30L106.5 26.2" {...LINE} className="stroke-primary" />
      <path d="M114.64 70A40 40 0 0 1 45.36 70" {...LINE} className="stroke-primary" />
      <path d="M44.6 79L45.36 70L53.5 73.8" {...LINE} className="stroke-primary" />
    </Art>
  );
}

/** "Anchor": one substantial block, its header in coral. */
function AnchorArt() {
  return (
    <Art>
      <rect x="40" y="12" width="80" height="76" rx="4" {...LINE} className={SOFT} />
      <path d="M40 32V16a4 4 0 0 1 4-4h72a4 4 0 0 1 4 4v16Z" {...LINE} className={CORAL} />
      <path d="M52 46h56M52 58h56M52 70h36" {...LINE} className={FAINT} />
    </Art>
  );
}

/** "Support": two smaller blocks, joined by a coral link. */
function SupportArt() {
  return (
    <Art>
      <rect x="18" y="26" width="52" height="48" rx="4" {...LINE} className={SOFT} />
      <rect x="90" y="26" width="52" height="48" rx="4" {...LINE} className={SOFT} />
      <path
        d="M28 40h32M28 52h32M28 64h18M100 40h32M100 52h32M100 64h18"
        {...LINE}
        className={FAINT}
      />
      <path d="M70 50h20" {...LINE} className="stroke-primary" />
      <circle cx="80" cy="50" r="4" className="fill-primary" />
    </Art>
  );
}

const DESK: Record<DeskKey, () => ReactElement> = {
  question: QuestionArt,
  angle: AngleArt,
  evidence: EvidenceArt,
  draft: DraftArt,
  edit: EditArt,
  refresh: RefreshArt,
};

/** The drawing for one step of the editorial desk. */
export function DeskArt({ stepKey }: { stepKey: DeskKey }) {
  const Drawing = DESK[stepKey];
  return <Drawing />;
}

const ISSUE: Record<string, () => ReactElement> = {
  Anchor: AnchorArt,
  Support: SupportArt,
  Refresh: RefreshArt,
};

/** The drawing for one kind of piece in a month's issue (`Refresh` shares the desk's drawing: same idea). */
export function IssueArt({ label }: { label: string }) {
  const Drawing = ISSUE[label] ?? AnchorArt;
  return <Drawing />;
}
