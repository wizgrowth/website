'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';

// An illustration, not a search: three example searches and the page each would
// land on, supplied by the client. A typed search gets an honest local answer.

const EXAMPLES = {
  visibility: {
    label: 'Get found',
    query: 'How do I get found?',
    title: 'Help the right people find your business.',
    copy: 'Clear services. Useful answers. Content that connects a real search to what you do best.',
    links: ['What we do', 'How we help', 'Start a conversation'],
  },
  content: {
    label: 'Better content',
    query: 'What should I write?',
    title: 'Useful content starts with a real question.',
    copy: 'Answer what your audience actually needs to know. Give your experience, ideas and point of view a clear place to live.',
    links: ['Your expertise', 'Useful answers', 'A clear next step'],
  },
  technical: {
    label: 'Technical SEO',
    query: 'Can search find my site?',
    title: 'A stronger foundation for being found.',
    copy: 'Clear page structure, accessible content and technical checks help remove barriers between your website and a useful search.',
    links: ['Site structure', 'Content clarity', 'Technical checks'],
  },
} as const;

type ExampleKey = keyof typeof EXAMPLES;
const KEYS = Object.keys(EXAMPLES) as ExampleKey[];

type Shown = { key: ExampleKey; custom: string | null };

export function SearchDemo() {
  const [pressed, setPressed] = useState<ExampleKey | null>('visibility');
  const [shown, setShown] = useState<Shown>({ key: 'visibility', custom: null });
  const [query, setQuery] = useState<string>(EXAMPLES.visibility.query);
  const [typing, setTyping] = useState(false);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearInterval(timer.current), []);

  function run(key: ExampleKey, custom: string | null) {
    window.clearInterval(timer.current);
    const text = custom ?? EXAMPLES[key].query;
    setPressed(custom ? null : key);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (custom || reduced) {
      setQuery(text);
      setShown({ key, custom });
      setTyping(false);
      return;
    }
    // Type the example into the box, then show its result.
    setTyping(true);
    setQuery('');
    let count = 0;
    timer.current = window.setInterval(() => {
      count += 1;
      setQuery(text.slice(0, count));
      if (count >= text.length) {
        window.clearInterval(timer.current);
        setShown({ key, custom: null });
        setTyping(false);
      }
    }, 28);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;
    const exact = KEYS.find((key) => EXAMPLES[key].query.toLowerCase() === text.toLowerCase());
    if (exact) run(exact, null);
    else run('visibility', text);
  }

  const example = EXAMPLES[shown.key];
  const title = shown.custom ? 'Connect the question to your expertise.' : example.title;
  const copy = shown.custom
    ? `For "${shown.custom}", this local demo shows how a useful page could introduce your brand and offer a clear next step.`
    : example.copy;

  return (
    <form id="search-demo-form" onSubmit={handleSubmit} className="min-w-0">
      <Label htmlFor="demo-query" className="sr-only">
        Try a search
      </Label>
      <div className="relative flex min-w-0 items-center gap-2">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 fill-none stroke-muted-foreground [stroke-linecap:round] [stroke-width:1.8]"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <Input
          id="demo-query"
          name="query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 pl-12 [&::-webkit-search-cancel-button]:hidden"
        />
        <Button type="submit" className="shrink-0 max-sm:hidden">
          Search
        </Button>
      </div>

      <div role="group" aria-label="Example searches" className="mt-4 flex flex-wrap gap-2">
        {KEYS.map((key) => (
          <Button
            key={key}
            type="button"
            variant="outline"
            size="sm"
            aria-pressed={pressed === key}
            onClick={() => run(key, null)}
            className="min-h-11 aria-pressed:border-primary aria-pressed:bg-secondary"
          >
            {EXAMPLES[key].label}
          </Button>
        ))}
      </div>

      {/*
        The result, as a four-tier ladder (design-system/claude-system.md, "Hierarchy"):
          1 title        display-sm serif, ink          the largest thing, and the only serif
          2 description  body-md, body colour           running text under it
          3 meta         nav-link / caption, ink, muted the source: small and quiet, above the title
          4 actions      nav-link, coral                standalone links: smaller than the description
        Three groups: [source] [title + description] [actions]. 8 inside a group (title to description), 32
        between groups, a hairline with 24 above the block. All values are the design system's scale.
      */}
      <div
        aria-live="polite"
        className={`mt-6 grid gap-8 border-t border-border pt-6 transition-opacity duration-200 ${typing ? 'opacity-35' : ''}`}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-caption"
          >
            Y
          </span>
          <span className="grid">
            <strong className="text-nav-link text-foreground">Your brand</strong>
            <small className="text-caption text-muted-foreground">Illustrative search result</small>
          </span>
        </div>
        <div className="grid gap-2">
          <h3 id="demo-result-title" className="font-serif text-display-sm text-foreground">
            {title}
          </h3>
          <p id="demo-result-copy" className="text-body-md text-body">
            {copy}
          </p>
        </div>
        <p className="flex flex-wrap gap-x-6 gap-y-2 text-nav-link text-primary-active">
          {example.links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </p>
      </div>
    </form>
  );
}
