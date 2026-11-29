import Link from 'next/link';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { Badge } from '@/app/components/ui/badge';
import { cardVariants } from '@/app/components/ui/card';
import type { CardData } from '@/app/components/wg';
import { cn } from '@/lib/utils';
import { CoverImage } from './cover-image';

type ArticleCardProps = {
  card: CardData;
  /** `grid` is the smaller card in the index grid; `related` is the roomier one under an article. */
  variant?: 'grid' | 'related';
  hidden?: boolean;
};

/**
 * An article card: an outline card with the cover on top, then the settled text recipe (the topic, the title
 * and its dek 8 apart, the byline and the arrow under a hairline). No 'use client' here: it renders on the
 * server, and inside the client-side filter when the index grid is filtered. Hidden cards stay in the HTML for
 * crawlers.
 */
export function ArticleCard({ card, variant = 'related', hidden = false }: ArticleCardProps) {
  const grid = variant === 'grid';
  return (
    <article
      data-category={card.topicValue}
      hidden={hidden}
      className={cn(
        cardVariants({ variant: 'outline' }),
        'flex min-w-0 flex-col overflow-clip transition-colors hover:border-primary [&[hidden]]:hidden',
      )}
    >
      <Link
        href={card.href}
        aria-label={card.title}
        tabIndex={-1}
        className="block overflow-clip bg-card"
      >
        <CoverImage
          cover={card.cover}
          fallback={card.fallback}
          sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={cn('block w-full object-cover', grid ? 'h-40' : 'aspect-[1.75] h-auto')}
        />
      </Link>
      <div className="grid flex-1 content-between gap-6 p-6">
        <div className="grid justify-items-start gap-4">
          <Badge>{card.topic}</Badge>
          <div className="grid gap-2">
            <h3 className="text-title-md">
              <Link
                href={card.href}
                className="rounded-xs hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {card.title}
              </Link>
            </h3>
            {card.dek ? (
              <p className={cn('text-body-sm text-body', grid && 'line-clamp-2')}>{card.dek}</p>
            ) : null}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-caption text-muted-foreground">
          <span>{card.byline}</span>
          <Link
            href={card.href}
            aria-label={`Read: ${card.title}`}
            className="grid size-8 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowTopRightIcon aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
