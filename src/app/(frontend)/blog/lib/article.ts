import { format } from 'date-fns';
import type { BlogInner, Media, User } from '@/payload-types';
import { CANONICAL_ORIGIN, ORG_ID } from '@/app/components/wg/constants';
import { coverOf, postHref } from '@/app/components/wg';

/** The post's author, when the CMS resolved the relation to a user (not just an id). */
export function authorOf(post: BlogInner): User | null {
  return post.publishedBy && typeof post.publishedBy === 'object' ? post.publishedBy : null;
}

export function pictureOf(author: User | null): Media | null {
  const p = author?.profilePicture;
  return p && typeof p === 'object' ? p : null;
}

/** "25 November 2026". */
export function formatDate(iso: string | null | undefined) {
  if (!iso) return '';
  return format(new Date(iso), 'd MMMM yyyy');
}

/** The breadcrumb list behind the structured data: Home, Blog, the article. */
export function crumbsFor(post: BlogInner) {
  return [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog/' },
    { label: post.crumb || post.title || 'Article', href: postHref(post) },
  ];
}

/** The Article node for an article's JSON-LD. */
export function articleSchema(post: BlogInner) {
  const author = authorOf(post);
  const cover = coverOf(post);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.dek ?? post.meta?.description ?? undefined,
    image: cover.src.startsWith('http') ? cover.src : `${CANONICAL_ORIGIN}${cover.src}`,
    datePublished: post.publishedDate ?? post.createdAt,
    dateModified: post.updatedAt,
    author: author
      ? {
          '@type': 'Person',
          name: author.name,
          ...(author.designation ? { jobTitle: author.designation } : {}),
          url: `${CANONICAL_ORIGIN}/about/`,
        }
      : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${CANONICAL_ORIGIN}${postHref(post)}` },
  };
}
