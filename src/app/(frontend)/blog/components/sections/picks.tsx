import Link from 'next/link';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { Badge } from '@/app/components/ui/badge';
import { cardVariants } from '@/app/components/ui/card';
import { cardData, type BlogSummary } from '@/app/components/wg';
import { cn } from '@/lib/utils';
import { CoverImage } from '../cover-image';

/** "Worth your time": the two most recent articles after the spotlight, as outline tiles with a small cover. */
export function Picks({ posts }: { posts: BlogSummary[] }) {
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="picks-title" className="grid gap-8">
      <div className="flex items-end justify-between gap-4">
        <h2 id="picks-title" className="font-serif text-display-md">
          Worth your time.
        </h2>
        <p className="text-nav-link text-muted-foreground">Editor’s picks</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {posts.map((post) => {
          const card = cardData(post);
          return (
            <Link
              href={card.href}
              key={card.id}
              className={cn(
                cardVariants({ variant: 'outline' }),
                'group grid grid-cols-[minmax(0,1fr)_6rem] items-center gap-6 p-6 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
            >
              <div className="grid justify-items-start gap-4">
                <Badge>{card.topic}</Badge>
                <h3 className="text-title-md group-hover:underline group-hover:underline-offset-4">
                  {card.title}
                </h3>
                <span className="flex items-center gap-2 text-caption text-muted-foreground">
                  {card.byline}
                  <ArrowTopRightIcon aria-hidden="true" className="text-foreground" />
                </span>
              </div>
              <CoverImage
                cover={card.cover}
                fallback={card.fallback}
                size={{ width: 96, height: 96 }}
                sizes="96px"
                className="size-24 rounded-md object-cover"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
