'use client';

import { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';

type Block = { number: string; label: string; text: string };

const LINE = {
  strokeWidth: 1.5,
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Where each block sits in the drawing, in the drawing's own units (300 by 400); the numbered chips are laid over it at these. */
const SLOTS = [
  { y: 26, h: 30 },
  { y: 66, h: 92 },
  { y: 168, h: 44 },
  { y: 222, h: 56 },
  { y: 288, h: 48 },
  { y: 346, h: 30 },
] as const;
const CHIP_X = 276;
const WIDTH = 300;
const HEIGHT = 400;

const BLOCK =
  'fill-background stroke-foreground/25 transition-colors duration-300 motion-reduce:transition-none';
const BLOCK_ON = 'fill-primary/10 stroke-primary';
const CHIP =
  'grid size-5 shrink-0 place-items-center rounded-full border border-foreground/25 bg-background text-caption text-foreground transition-colors duration-300 motion-reduce:transition-none md:size-6';
const CHIP_ON = 'border-primary text-primary-active';

/** A tall page with its six jobs as stacked blocks; the active block takes the coral outline. */
function PageMapArt({ active }: { active: number | null }) {
  const [nav, hero, next, proof, depth, conversion] = SLOTS;
  const block = (index: number) => cn(BLOCK, active === index && BLOCK_ON);
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 size-full"
    >
      <rect
        x="10"
        y="10"
        width="280"
        height="380"
        rx="10"
        {...LINE}
        className="fill-background stroke-foreground/25"
      />

      {/* 1. navigation */}
      <rect x="24" y={nav.y} width="252" height={nav.h} rx="6" {...LINE} className={block(0)} />
      <circle cx="40" cy="41" r="5" className="fill-foreground/30" />
      <rect x="58" y="39" width="28" height="4" rx="2" className="fill-foreground/20" />
      <rect x="92" y="39" width="22" height="4" rx="2" className="fill-foreground/20" />
      <rect x="120" y="39" width="26" height="4" rx="2" className="fill-foreground/20" />
      <rect
        x="214"
        y="34"
        width="40"
        height="14"
        rx="7"
        {...LINE}
        className="fill-none stroke-foreground/35"
      />

      {/* 2. hero */}
      <rect x="24" y={hero.y} width="252" height={hero.h} rx="8" {...LINE} className={block(1)} />
      <rect x="40" y="86" width="110" height="9" rx="4.5" className="fill-foreground/35" />
      <rect x="40" y="101" width="84" height="9" rx="4.5" className="fill-foreground/35" />
      <rect x="40" y="122" width="116" height="4" rx="2" className="fill-foreground/20" />
      <rect x="40" y="131" width="92" height="4" rx="2" className="fill-foreground/20" />
      <rect
        x="172"
        y="82"
        width="88"
        height="62"
        rx="5"
        {...LINE}
        className="fill-foreground/10 stroke-foreground/25"
      />
      <circle cx="194" cy="100" r="6" className="fill-foreground/15" />
      <path
        d="M178 138 L206 114 L226 130 L240 120 L254 138 Z"
        {...LINE}
        className="fill-foreground/15 stroke-foreground/30"
      />

      {/* 3. next action */}
      <rect x="24" y={next.y} width="252" height={next.h} rx="8" {...LINE} className={block(2)} />
      <rect
        x="40"
        y="181"
        width="88"
        height="18"
        rx="6"
        {...LINE}
        className="fill-none stroke-foreground/35"
      />
      <rect
        x="136"
        y="181"
        width="88"
        height="18"
        rx="6"
        {...LINE}
        className="fill-none stroke-foreground/35"
      />

      {/* 4. proof */}
      <rect x="24" y={proof.y} width="252" height={proof.h} rx="8" {...LINE} className={block(3)} />
      {[44, 124, 204].map((x) => (
        <g key={x}>
          <circle cx={x + 7} cy="240" r="7" className="fill-foreground/20" />
          <rect x={x + 20} y="238" width="36" height="4" rx="2" className="fill-foreground/35" />
          <rect x={x} y="254" width="60" height="4" rx="2" className="fill-foreground/15" />
          <rect x={x} y="263" width="44" height="4" rx="2" className="fill-foreground/15" />
        </g>
      ))}

      {/* 5. depth */}
      <rect x="24" y={depth.y} width="252" height={depth.h} rx="8" {...LINE} className={block(4)} />
      {[40, 154].map((x) => (
        <g key={x}>
          <rect x={x} y="301" width="100" height="5" rx="2.5" className="fill-foreground/30" />
          <rect x={x} y="312" width="80" height="4" rx="2" className="fill-foreground/15" />
          <rect x={x} y="321" width="90" height="4" rx="2" className="fill-foreground/15" />
        </g>
      ))}

      {/* 6. conversion: the last step, with the page's one coral button */}
      <rect
        x="24"
        y={conversion.y}
        width="252"
        height={conversion.h}
        rx="6"
        {...LINE}
        className={block(5)}
      />
      <rect x="40" y="359" width="92" height="5" rx="2.5" className="fill-foreground/30" />
      <rect x="192" y="353" width="68" height="16" rx="5" className="fill-primary" />
    </svg>
  );
}

/**
 * The page map: a tall page with its six jobs numbered on the left, the six jobs as cards on the right. Hovering a card
 * lights its block in the drawing (the only state this section has). Every word is in the server HTML.
 */
export function PageMap({ blocks }: { blocks: readonly Block[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card className="grid place-items-center rounded-xl p-6 md:p-8">
        <div className="relative aspect-[3/4] w-full max-w-[520px]">
          <PageMapArt active={active} />
          {SLOTS.map((slot, index) => (
            <span
              key={slot.y}
              aria-hidden="true"
              className={cn(
                CHIP,
                active === index && CHIP_ON,
                'absolute -translate-x-1/2 -translate-y-1/2',
              )}
              style={{
                left: `${(CHIP_X / WIDTH) * 100}%`,
                top: `${(slot.y / HEIGHT) * 100}%`,
              }}
            >
              {blocks[index].number}
            </span>
          ))}
        </div>
      </Card>
      <ol role="list" className="m-0 grid list-none grid-cols-1 gap-2 p-0 lg:grid-rows-6">
        {blocks.map((block, index) => (
          <li key={block.label} className="grid">
            <Card
              data-item={block.number}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              className="grid content-center gap-2 border border-transparent p-6 transition-colors hover:border-primary motion-reduce:transition-none"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className={cn(CHIP, active === index && CHIP_ON)}>
                  {block.number}
                </span>
                <p className="text-nav-link text-muted-foreground">{block.label}</p>
              </div>
              <h3 className="text-title-md">{block.text}</h3>
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
}
