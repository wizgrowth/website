import { BUYER_QUESTIONS, MAP_SOURCES } from '../constants/ai';
import { cn } from '@/lib/utils';

type SourcePanelProps = {
  question: (typeof BUYER_QUESTIONS)[number];
};

// One curve per source: from the middle of its row on the left to the answer's node at the right, in a box that
// stretches over the whole column of chips (so the rows are `(index + 0.5) * 20` percent down it).
function curve(index: number) {
  const y = (index + 0.5) * (100 / MAP_SOURCES.length);
  return `M0 ${y}C50 ${y} 50 50 100 50`;
}

/**
 * What the Answer map's dark panel shows for one buyer question: the question, the five sources as text chips (the
 * ones that tend to support this answer have a coral border and a filled coral dot, the others are dim with a hollow
 * dot), flat lines joining them to a coral node, and the answer sentence. Server-rendered for every question, so
 * all four answers are in the HTML.
 */
export function SourcePanel({ question }: SourcePanelProps) {
  const lit = MAP_SOURCES.map((_, index) => question.on.includes(index));
  const order = [...MAP_SOURCES.keys()].sort((a, b) => Number(lit[a]) - Number(lit[b]));

  return (
    <div className="grid gap-8">
      <div className="grid gap-2">
        <p className="text-caption text-on-dark-soft">Buyer prompt</p>
        <h3 className="max-w-[28ch] text-balance font-serif text-display-sm">
          {question.question}
        </h3>
      </div>

      <div className="grid grid-cols-[auto_minmax(24px,1fr)] items-stretch gap-y-8 md:grid-cols-[auto_minmax(32px,1fr)_minmax(0,1.4fr)]">
        <ul className="m-0 grid list-none grid-rows-5 p-0">
          {MAP_SOURCES.map((source, index) => (
            <li key={source} className="flex items-center py-1">
              <span
                className={cn(
                  'flex w-full items-center gap-2 rounded-full border bg-surface-dark px-4 py-1 text-caption',
                  lit[index]
                    ? 'border-primary text-on-dark'
                    : 'border-on-dark/15 text-on-dark-soft',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-2 shrink-0 rounded-full',
                    lit[index] ? 'bg-primary' : 'border border-on-dark/25',
                  )}
                />
                {source}
                {lit[index] ? <span className="sr-only">, used in this answer</span> : null}
              </span>
            </li>
          ))}
        </ul>

        <div aria-hidden="true" className="relative">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            focusable="false"
            fill="none"
            className="absolute inset-0 size-full"
          >
            {order.map((index) => (
              <path
                key={index}
                d={curve(index)}
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                className={lit[index] ? 'stroke-primary' : 'stroke-on-dark/15'}
              />
            ))}
          </svg>
          <span className="absolute right-0 top-1/2 size-4 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/25 md:translate-x-1/2" />
        </div>

        <div className="col-span-2 grid gap-2 self-center rounded-lg bg-surface-dark p-6 md:col-span-1">
          <p className="text-caption text-on-dark-soft">Answer: concept</p>
          <p className="text-body-md text-on-dark">{question.answer}</p>
        </div>
      </div>
    </div>
  );
}
