'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import type { Cover } from '@/app/components/wg';
import { cn } from '@/lib/utils';
import { AnswersCoverArt, SearchCoverArt } from './cover-art';

type CoverImageProps = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> & {
  cover: Cover;
  /** The stock cover for the topic: shown (as a drawing) if the cover fails to load. */
  fallback: Cover;
  /** Override the intrinsic size, e.g. for thumbnails. */
  size?: { width: number; height: number };
};

// An article without a picture of its own gets the stock cover for its topic (`BLOG_COVERS`). The old stock
// pictures were lilac and lime photographs; they are drawn now, flat, in the site's colours. CMS images live
// in an external object store: if it is unreachable, a card with a broken picture is worse than a card with
// the topic's drawing.
// (Only the type is imported from '@/app/components/wg': its barrel pulls in the CMS, which must not reach the browser. The
// stock covers are recognised by their folder; the search one has the magnifying glass in its name. See `BLOG_COVERS`
// in blog-data.ts.)
const STOCK_FOLDER = '/images/blog/';
const isStock = (cover: Cover) => cover.src.startsWith(STOCK_FOLDER);
const isSearchCover = (cover: Cover) => cover.src.includes('magnifying-glass');

function CoverArt({ cover, className }: { cover: Cover; className?: string }) {
  return (
    <div role="img" aria-label={cover.alt} className={cn('block overflow-clip bg-card', className)}>
      {isSearchCover(cover) ? <SearchCoverArt /> : <AnswersCoverArt />}
    </div>
  );
}

/** The article's picture, or the topic's drawing. `className` sizes either one (give it a height or an aspect ratio). */
export function CoverImage({ cover, fallback, size, className, ...rest }: CoverImageProps) {
  const [failed, setFailed] = useState(false);
  const shown = failed ? fallback : cover;
  if (isStock(shown)) return <CoverArt cover={shown} className={className} />;
  return (
    <Image
      {...rest}
      src={shown.src}
      alt={shown.alt}
      width={size?.width ?? shown.width}
      height={size?.height ?? shown.height}
      className={className}
      onError={() => {
        if (!failed && cover.src !== fallback.src) setFailed(true);
      }}
    />
  );
}
