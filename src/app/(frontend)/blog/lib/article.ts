import { format } from 'date-fns';
import type { BlogInner, Media, User } from '@/payload-types';
import type { FallbackImage, MediaObject } from '@/lib/get-meta';
import { CANONICAL_ORIGIN, ORG_ID } from '@/app/components/wg/constants';
import { coverOf, postHref, postImage } from '@/app/components/wg';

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

/**
 * The picture a shared link shows when the article's SEO tab has none: its cover (the same one the banner shows),
 * else the topic's stock cover. An uploaded cover uses the media library's share-sized version (`sizes.og`) when it
 * has one, else the original. Paths on this site are made absolute by `getMeta`.
 */
export function shareImageOf(post: BlogInner): FallbackImage {
  const cover = coverOf(post);
  const shareSized = (postImage(post) as MediaObject | null)?.sizes?.og;
  if (shareSized?.url) {
    return {
      url: shareSized.url,
      width: shareSized.width,
      height: shareSized.height,
      alt: cover.alt,
    };
  }
  return { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt };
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
