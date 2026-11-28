import { PageBreadcrumb } from '@/app/components/breadcrumb/page-breadcrumb';
import { ArrowDownIcon } from '@/app/components/icons/radix-icons';
import { Badge } from '@/app/components/ui/badge';
import type { BlogInner } from '@/payload-types';
import { coverOf, fallbackCoverOf, postDate, topicOf } from '@/components/wg';
import type { ArticleHeading } from '@/payload-components/richtext/headings';
import { CoverImage } from '../../../components/cover-image';
import { authorOf, formatDate } from '../../../lib/article';
import { Avatar } from './author';

/**
 * The article's top: the trail, then an editorial header (the topic and reading time, the title and its dek, the
 * "Start reading" link on the left; the cover on the right), then the author row with the date under a hairline.
 */
export function Banner({ post, headings }: { post: BlogInner; headings: ArticleHeading[] }) {
  const author = authorOf(post);
  const topic = topicOf(post);
  const cover = coverOf(post);
  const published = postDate(post);
  const updated = post.updatedAt;
  const changed = formatDate(updated) !== formatDate(published);

  return (
    <>
      <PageBreadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog/' },
          { label: post.crumb || topic.label },
        ]}
      />
      <div className="py-12 md:py-16">
        <div className="container grid gap-12">
          <header className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="grid gap-8">
              <div className="flex flex-wrap items-center gap-3">
                <Badge>{topic.label}</Badge>
                {post.readingTime && (
                  <span className="text-caption text-muted-foreground">{post.readingTime}</span>
                )}
              </div>
              <div className="grid gap-4">
                <h1 className="text-balance font-serif text-display-lg">{post.title}</h1>
                {post.dek && (
                  <p className="max-w-[52ch] text-pretty text-title-md text-body-strong">
                    {post.dek}
                  </p>
                )}
              </div>
              {headings[0] && (
                <a
                  href={`#${headings[0].id}`}
                  className="inline-flex items-center gap-2 justify-self-start rounded-xs text-nav-link text-primary-active hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Start reading <ArrowDownIcon aria-hidden="true" />
                </a>
              )}
            </div>
            <figure className="m-0 overflow-clip rounded-xl bg-card">
              <CoverImage
                cover={cover}
                fallback={fallbackCoverOf(post)}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="block aspect-[1.42] h-auto w-full object-cover"
              />
            </figure>
          </header>
          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
            <Avatar post={post} size={40} className="size-10" />
            <div className="grid">
              <strong className="text-nav-link text-foreground">
                {author?.name ?? 'WizGrowth'}
              </strong>
              <span className="text-caption text-muted-foreground">
                {author?.designation ?? 'Practical ideas. A clearer next step.'}
              </span>
            </div>
            <time
              dateTime={changed ? updated : published}
              className="ml-auto whitespace-nowrap text-body-sm text-muted-foreground"
            >
              {changed ? `Updated ${formatDate(updated)}` : formatDate(published)}
            </time>
          </div>
        </div>
      </div>
    </>
  );
}
