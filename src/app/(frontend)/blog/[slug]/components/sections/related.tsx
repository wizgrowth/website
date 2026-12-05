import Link from 'next/link';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import type { BlogInner } from '@/payload-types';
import { cardData, type BlogSummary } from '@/app/components/wg';
import { ArticleCard } from '../../../components/article-card';

/**
 * Editor-chosen related posts first (populated with the collection's defaultPopulate, so without
 * their bodies); otherwise the most recent others in the article's topic, topped up with the most recent
 * others overall (`getRecentPosts`). A cream band (the pacing: the body above is the canvas); the grid holds two.
 */
export function Related({ post, recent }: { post: BlogInner; recent: BlogSummary[] }) {
  const chosen = (post.relatedPosts ?? []).filter(
    (p): p is BlogInner => typeof p === 'object' && p !== null,
  );
  const items = (chosen.length > 0 ? chosen : recent).slice(0, 2);
  if (items.length === 0) return null;
  return (
    <section aria-label="Related articles" className="bg-muted py-16 md:py-24">
      <div className="container grid gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-display-md">Keep the ideas going.</h2>
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 rounded-xs text-nav-link text-primary-active hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            All articles <ArrowTopRightIcon aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((p) => (
            <ArticleCard key={p.id} card={cardData(p)} />
          ))}
        </div>
      </div>
    </section>
  );
}
