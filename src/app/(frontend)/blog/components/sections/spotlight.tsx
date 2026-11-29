import Link from 'next/link';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { Badge } from '@/app/components/ui/badge';
import { Card } from '@/app/components/ui/card';
import { cardData, type BlogSummary } from '@/app/components/wg';
import { CoverImage } from '../cover-image';

/**
 * The editor's spotlight: the editor-flagged featured article, else the newest, as one dark card (the bento
 * recipe's dark tile): the text on the left in the settled recipe ([meta and topic] [title and dek, 8 to 12
 * apart] [the link]), the cover on the right.
 */
export function Spotlight({ post }: { post: BlogSummary }) {
  const card = cardData(post);
  return (
    <section aria-labelledby="feature-title">
      <Card
        variant="dark"
        className="grid grid-cols-1 gap-8 rounded-xl p-6 md:p-8 lg:grid-cols-2 lg:items-center"
      >
        <div className="grid gap-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-nav-link text-on-dark-soft">
              {post.featuredLabel || 'The editor’s spotlight'}
            </p>
            <Badge variant="outline" className="border-surface-dark-elevated text-on-dark-soft">
              {card.topic}
            </Badge>
          </div>
          <div className="grid gap-3">
            <h2 id="feature-title" className="font-serif text-display-md">
              <Link
                href={card.href}
                className="rounded-xs hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {card.title}
              </Link>
            </h2>
            {card.dek ? (
              <p className="max-w-[44ch] text-body-md text-on-dark-soft">{card.dek}</p>
            ) : null}
          </div>
          <div className="grid justify-items-start gap-4">
            <Link
              href={card.href}
              className="inline-flex items-center gap-2 rounded-xs text-nav-link text-primary hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Read the article <ArrowTopRightIcon aria-hidden="true" />
            </Link>
            <span className="text-caption text-on-dark-soft">{card.byline}</span>
          </div>
        </div>
        <Link
          href={card.href}
          aria-label={`Read: ${card.title}`}
          className="block overflow-clip rounded-lg"
        >
          <CoverImage
            cover={card.cover}
            fallback={card.fallback}
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
            className="block aspect-[1.5] h-auto w-full object-cover"
          />
        </Link>
      </Card>
    </section>
  );
}
