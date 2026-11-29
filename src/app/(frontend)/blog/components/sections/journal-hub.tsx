'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowTopRightIcon,
  MagnifyingGlassIcon,
} from '@/app/components/icons/radix-icons';
import { GeometricPattern } from '@/app/components/pattern/geometric-pattern';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import type { CardData } from '@/app/components/wg';
import { ArticleCard } from '../article-card';
import { EnquiryButton } from '../enquiry-button';
import { PAGE_SIZE } from '../../constants/blog';
import { pageList } from '../../lib/pager';

type Topic = { value: string; label: string; count: number };

type JournalHubProps = {
  items: CardData[];
  topics: Topic[];
  /** The spotlight and editor's picks, rendered on the server, shown above the grid. */
  children: ReactNode;
};

/**
 * The index, on a cream band: a rail on the left (search, the topic filter and, from 1024px, a call to action on
 * a patterned card) and the content on the right (the spotlight and picks, then every article in a grid, twelve
 * to a page). All cards are in the HTML for crawlers; the filter and the pager only hide, so a search engine
 * still sees the whole archive. The pressed topic has the coral border (the system's selected state).
 */
export function JournalHub({ items, topics, children }: JournalHubProps) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');
  const [page, setPage] = useState(1);
  const grid = useRef<HTMLElement>(null);

  const needle = query.trim().toLocaleLowerCase();
  const matching = useMemo(() => {
    const matches = (card: CardData) =>
      (topic === 'all' || card.topicValue === topic) &&
      (!needle || `${card.title} ${card.dek} ${card.topic}`.toLocaleLowerCase().includes(needle));
    return items.filter(matches).map((card) => card.id);
  }, [items, topic, needle]);

  const count = matching.length;
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = new Set(matching.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE));

  // A new page brings the reader back to the top of the grid. Filter and search changes go back
  // to page one without scrolling.
  const goTo = (next: number) => {
    setPage(next);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    grid.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };
  const changeTopic = (value: string) => {
    setTopic(value);
    setPage(1);
  };
  const changeQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const reset = () => {
    setQuery('');
    setTopic('all');
    setPage(1);
    document.getElementById('article-search')?.focus();
  };

  const title = needle
    ? 'Search results'
    : topic === 'all'
      ? 'Explore the journal.'
      : (topics.find((t) => t.value === topic)?.label ?? topic);

  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <aside
          aria-label="Find an article"
          className="grid content-start gap-8 lg:sticky lg:top-24 lg:self-start"
        >
          <label htmlFor="article-search" className="grid gap-2">
            <span className="text-nav-link text-muted-foreground">Find your next read</span>
            <span className="relative block">
              <MagnifyingGlassIcon
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                id="article-search"
                placeholder="Search articles"
                autoComplete="off"
                value={query}
                onChange={(e) => changeQuery(e.target.value)}
                className="pl-12"
              />
            </span>
          </label>
          <div className="grid gap-2">
            <p className="text-nav-link text-muted-foreground">Explore topics</p>
            <div
              role="group"
              aria-label="Filter articles by topic"
              className="flex flex-wrap gap-2 lg:flex-col lg:gap-1"
            >
              <TopicButton
                pressed={topic === 'all'}
                onClick={() => changeTopic('all')}
                label="All articles"
                count={items.length}
              />
              {topics.map((t) => (
                <TopicButton
                  key={t.value}
                  pressed={topic === t.value}
                  onClick={() => changeTopic(t.value)}
                  label={t.label}
                  count={t.count}
                />
              ))}
            </div>
          </div>
          <Card className="hidden gap-8 overflow-clip p-0 lg:grid">
            <div aria-hidden="true" className="relative h-24 overflow-clip bg-card">
              <GeometricPattern tone="cream" kind="scales" size={22} />
            </div>
            <div className="grid gap-8 px-6 pb-6">
              <div className="grid gap-2">
                <h2 className="text-title-md">A little clarity goes a long way.</h2>
                <p className="text-body-sm text-body">
                  Let’s find what needs to move first in your business.
                </p>
              </div>
              <EnquiryButton label="Let’s talk growth" />
            </div>
          </Card>
        </aside>

        <div className="grid min-w-0 gap-12">
          {children}
          <section aria-labelledby="j-results-title" ref={grid} className="grid scroll-mt-24 gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="j-results-title" className="font-serif text-display-md">
                {title}
              </h2>
              <span
                id="j-result-count"
                role="status"
                aria-live="polite"
                className="whitespace-nowrap text-body-sm text-muted-foreground"
              >
                {count} {count === 1 ? 'article' : 'articles'}
                {pages > 1 ? ` · page ${current} of ${pages}` : ''}
              </span>
            </div>
            <div
              id="j-article-grid"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {items.map((card) => (
                <ArticleCard
                  key={card.id}
                  card={card}
                  variant="grid"
                  hidden={!shown.has(card.id)}
                />
              ))}
            </div>
            {count === 0 && (
              <Card
                id="article-empty"
                className="grid justify-items-center gap-8 p-8 text-center md:p-12"
              >
                <div className="grid gap-2">
                  <h3 className="text-title-md">No articles found.</h3>
                  <p className="text-body-md text-body">
                    Try a different word or choose another topic.
                  </p>
                </div>
                <Button type="button" id="reset-search" onClick={reset} variant="outline">
                  Show all articles <ArrowTopRightIcon aria-hidden="true" />
                </Button>
              </Card>
            )}
            {pages > 1 && (
              <nav
                aria-label="Article pages"
                className="flex flex-wrap items-center justify-center gap-2 border-t border-border pt-8"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => goTo(current - 1)}
                  disabled={current === 1}
                  aria-label="Previous page"
                >
                  <ArrowLeftIcon aria-hidden="true" /> Prev
                </Button>
                {pageList(current, pages).map((p, i) =>
                  p === 'gap' ? (
                    <span
                      aria-hidden="true"
                      key={`gap-${i}`}
                      className="min-w-6 text-center text-muted-foreground"
                    >
                      …
                    </span>
                  ) : (
                    <Button
                      type="button"
                      key={p}
                      variant="outline"
                      size="sm"
                      onClick={() => goTo(p)}
                      aria-current={p === current ? 'page' : undefined}
                      aria-label={`Page ${p}`}
                      className="min-w-9 tabular-nums aria-[current=page]:border-primary aria-[current=page]:bg-secondary"
                    >
                      {p}
                    </Button>
                  ),
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => goTo(current + 1)}
                  disabled={current === pages}
                  aria-label="Next page"
                >
                  Next <ArrowRightIcon aria-hidden="true" />
                </Button>
              </nav>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}

function TopicButton({
  pressed,
  onClick,
  label,
  count,
}: {
  pressed: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="flex h-10 items-center justify-between gap-2 rounded-md border border-border bg-background px-3 text-left text-nav-link text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary lg:border-transparent lg:bg-transparent lg:hover:bg-background lg:aria-pressed:border-primary lg:aria-pressed:bg-background"
    >
      {label}
      <span className="hidden text-caption tabular-nums text-muted-foreground lg:inline">
        {count}
      </span>
    </button>
  );
}
