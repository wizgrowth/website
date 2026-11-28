import Image from 'next/image';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { cardVariants } from '@/app/components/ui/card';
import type { BlogInner } from '@/payload-types';
import { cn } from '@/lib/utils';
import { authorOf, pictureOf } from '../../../lib/article';

/** The round avatar: the author's photo, else their initials on a cream disc. */
export function Avatar({
  post,
  size,
  className,
}: {
  post: BlogInner;
  size: number;
  className?: string;
}) {
  const author = authorOf(post);
  const picture = pictureOf(author);
  const name = author?.name ?? 'WizGrowth';
  const base =
    'grid shrink-0 place-items-center overflow-clip rounded-full bg-secondary text-caption text-foreground';
  if (picture?.url) {
    return (
      <span className={cn(base, className)}>
        <Image
          src={picture.url}
          alt={picture.alt || name}
          width={size}
          height={size}
          className="size-full object-cover text-transparent"
        />
      </span>
    );
  }
  const initials = author
    ? name
        .split(/\s+/)
        .map((part) => part.charAt(0))
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'WG';
  return (
    <span aria-hidden="true" className={cn(base, className)}>
      {initials || 'WG'}
    </span>
  );
}

/** The author block at the end of the body, on an outline card; the team byline when no author is set. */
export function Publisher({ post }: { post: BlogInner }) {
  const author = authorOf(post);
  return (
    <section
      className={cn(
        cardVariants({ variant: 'outline' }),
        'mt-12 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 p-6 md:gap-6 md:p-8',
      )}
    >
      <Avatar post={post} size={48} className="size-12" />
      <div className="grid gap-4">
        <div className="grid gap-2">
          <h2 className="text-title-lg">
            {author ? `Written by ${author.name}` : 'Published by WizGrowth'}
          </h2>
          {author?.designation && (
            <p className="text-nav-link text-muted-foreground">{author.designation}</p>
          )}
          <p className="text-body-md text-body">
            {author?.description ||
              'Practical thinking on search, content and business growth from the WizGrowth team in Kochi.'}
          </p>
        </div>
        <a
          href="/about/"
          className="inline-flex items-center gap-2 justify-self-start rounded-xs text-nav-link text-primary-active hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          About WizGrowth <ArrowTopRightIcon aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
