'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ArticleHeading } from '@/payload-components/richtext/headings';

type ReadingRailProps = {
  headings: ArticleHeading[];
  /** For the article_view and article_read_progress analytics events. */
  slug: string;
  /** The call to action under the contents, rendered on the server. */
  children?: ReactNode;
};

const DESKTOP = '(min-width: 1280px)';

// The reading state: how far through the body the reader is, and which section is current.
// `anchor` is the reading line below the viewport top.
function readingState(
  scroll: number,
  viewport: number,
  top: number,
  height: number,
  sections: number[],
  anchor: number,
) {
  const distance = Math.max(1, height - viewport + anchor);
  const fraction = Math.max(0, Math.min(1, (scroll + anchor - top) / distance));
  let current = 0;
  sections.forEach((position, i) => {
    if (position <= scroll + anchor + 8) current = i;
  });
  return { fraction, current };
}

function emit(detail: Record<string, unknown>) {
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(detail);
  document.dispatchEvent(new CustomEvent('wg:analytics', { detail }));
}

/**
 * The contents rail, the reading meter and the thin progress line at the top of the page. The
 * contents list is open on wide screens and folds on narrow ones. On wide screens the rail is a
 * column beside the text; below that it is a sticky bar above it.
 */
export function ReadingRail({ headings, slug, children }: ReadingRailProps) {
  const [open, setOpen] = useState(true);
  const [percent, setPercent] = useState(0);
  const [current, setCurrent] = useState(0);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = matchMedia(DESKTOP);
    const sync = () => setOpen(desktop.matches);
    sync();
    desktop.addEventListener('change', sync);
    return () => desktop.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const body = document.querySelector<HTMLElement>('[data-article-body]');
    if (!body) return;
    const desktop = matchMedia(DESKTOP);
    const seen = new Set<number>();
    emit({ event: 'article_view', article: slug });
    let scheduled = false;
    const update = () => {
      scheduled = false;
      const rect = body.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const sections = Array.from(body.querySelectorAll<HTMLElement>('h2[id]')).map(
        (h) => h.getBoundingClientRect().top + window.scrollY,
      );
      const state = readingState(
        window.scrollY,
        window.innerHeight,
        top,
        rect.height,
        sections,
        desktop.matches ? 100 : 164,
      );
      if (progress.current) progress.current.style.transform = `scaleX(${state.fraction})`;
      setPercent(Math.round(state.fraction * 100));
      setCurrent(state.current);
      const read = (window.innerHeight - rect.top) / rect.height;
      for (const mark of [50, 90]) {
        if (read >= mark / 100 && !seen.has(mark)) {
          seen.add(mark);
          emit({ event: 'article_read_progress', article: slug, percent: mark });
        }
      }
    };
    const schedule = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.fonts?.ready.then(schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [slug]);

  return (
    <>
      <div
        ref={progress}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[110] h-0.5 w-full origin-left bg-primary [transform:scaleX(0)]"
      />
      <aside
        aria-label="Article contents"
        className="sticky top-20 z-20 mx-auto mb-8 w-full max-w-[780px] self-start rounded-lg border border-border bg-background min-[1280px]:top-28 min-[1280px]:col-start-1 min-[1280px]:m-0 min-[1280px]:max-h-[calc(100vh-9rem)] min-[1280px]:max-w-none min-[1280px]:overflow-auto min-[1280px]:border-0 min-[1280px]:bg-transparent"
      >
        {headings.length > 0 && (
          <details
            className="group min-[1280px]:rounded-lg min-[1280px]:border min-[1280px]:border-border min-[1280px]:bg-background min-[1280px]:p-4"
            open={open}
            onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
          >
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 text-nav-link text-foreground after:text-title-lg after:content-['+'] group-open:after:content-['−'] min-[1280px]:min-h-0 min-[1280px]:px-0 min-[1280px]:pb-4 min-[1280px]:after:hidden [&::-webkit-details-marker]:hidden">
              <span>In this article</span>
              <span
                aria-hidden="true"
                className="ml-auto text-caption tabular-nums text-muted-foreground"
              >
                {percent}%
              </span>
            </summary>
            <nav className="flex max-h-[35vh] flex-col gap-1 overflow-auto px-4 pb-4 min-[1280px]:max-h-none min-[1280px]:overflow-visible min-[1280px]:p-0 min-[1280px]:pb-4">
              {headings.map((h, i) => (
                <a
                  key={h.id}
                  href={`#${h.id}`}
                  aria-current={i === current ? 'location' : undefined}
                  onClick={() => {
                    if (!matchMedia(DESKTOP).matches) setOpen(false);
                  }}
                  className="rounded-xs border-l-2 border-transparent py-2 pl-3 text-body-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current=location]:border-primary aria-[current=location]:text-foreground"
                >
                  {h.title}
                </a>
              ))}
            </nav>
            <div className="grid gap-2 px-4 pb-4 min-[1280px]:p-0">
              <progress
                value={percent}
                max={100}
                aria-label="Article reading progress"
                className="block h-1 w-full appearance-none overflow-clip rounded-full border-0 bg-secondary text-primary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-secondary [&::-webkit-progress-value]:bg-primary"
              />
              <span className="text-caption text-muted-foreground">Your reading progress</span>
            </div>
          </details>
        )}
        {children}
      </aside>
    </>
  );
}
