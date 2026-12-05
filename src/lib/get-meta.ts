import { Metadata } from 'next';

// Type definitions for metadata
export interface MediaSize {
  url?: string | null;
  width?: number | null;
  height?: number | null;
  mimeType?: string | null;
  filesize?: number | null;
  filename?: string | null;
}

export interface MediaObject {
  id?: number;
  prefix?: string | null;
  alt?: string | null;
  caption?: string | Record<string, any> | null;
  updatedAt?: string;
  createdAt?: string;
  url?: string | null;
  thumbnailURL?: string | null;
  filename?: string | null;
  mimeType?: string | null;
  filesize?: number | null;
  width?: number | null;
  height?: number | null;
  focalX?: number | null;
  focalY?: number | null;
  sizes?: {
    thumbnail?: MediaSize;
    small?: MediaSize;
    medium?: MediaSize;
    large?: MediaSize;
    og?: MediaSize;
  };
}

export interface MetaSocial {
  id: string;
  platform: 'twitter' | 'facebook';
  ogTitle: string;
  ogDescription: string;
  ogImage: MediaObject;
}

export interface MetaData {
  title?: string | null;
  description?: string | null;
  image?: MediaObject | number | null;
  keywords?: string | null;
  metaRobots?: string | null;
  schema?: Record<string, any> | string | number | boolean | unknown[] | null;
  canonicalUrl?: string | null;
  metaSocial?: Array<{
    platform: 'twitter' | 'facebook';
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogImage?: MediaObject | number | null;
    id?: string | null;
  }> | null;
}

const DEFAULT_TITLE = 'Wizgrowth - India’s Leading Digital Marketing Agency';
const DEFAULT_DESCRIPTION =
  'Helping businesses grow through SEO, social media, content marketing, paid campaigns, website design and website development';
// Served from this site (src/app/opengraph-image.png), not the object store, which can be over quota.
const DEFAULT_OG_IMAGE = `${process.env.NEXT_PUBLIC_SITE_DOMAIN || 'https://www.wizgrowth.com'}/opengraph-image.png`;

export type MetaFallback = {
  /** Used when the CMS meta field is empty, so each page still has its own. */
  title?: string;
  description?: string;
};

/** Passing this makes the page an Open Graph `article`, with its dates (ISO strings). */
export type ArticleMeta = {
  publishedTime?: string | null;
  modifiedTime?: string | null;
};

/** The share picture used when the SEO tab has none. `url` may be a path on this site. */
export type FallbackImage = {
  url: string;
  width?: number | null;
  height?: number | null;
  alt?: string | null;
};

export async function getMeta({
  meta,
  path,
  fallback,
  article,
  fallbackImage,
}: {
  meta?: MetaData;
  /** Page path, e.g. "/services/". Used to emit a self-referencing canonical. */
  path?: string;
  fallback?: MetaFallback;
  /** Blog articles only: `og:type` becomes `article` and the dates are added. Omit for every other page. */
  article?: ArticleMeta;
  /** Blog articles only: the picture to share when the SEO tab has none, before the brand image. */
  fallbackImage?: FallbackImage;
}): Promise<Metadata> {
  // Get the base URL from environment or construct it
  const baseUrl = process.env.NEXT_PUBLIC_SITE_DOMAIN || 'https://www.wizgrowth.com';

  // Construct full image URLs
  const getFullImageUrl = (url?: string) => {
    if (!url) return undefined;
    return url.startsWith('http') ? url : `${baseUrl}${url}`;
  };

  // Open Graph kind: "website" for every page, "article" (with its dates) for a blog article.
  const ogKind = article
    ? ({
        type: 'article',
        publishedTime: article.publishedTime || undefined,
        modifiedTime: article.modifiedTime || undefined,
      } as const)
    : ({ type: 'website' } as const);

  const title = meta?.title || fallback?.title || DEFAULT_TITLE;
  const description = meta?.description || fallback?.description || DEFAULT_DESCRIPTION;

  // The article's own picture, shared when the SEO tab has none; else the brand image.
  const fallbackUrl = getFullImageUrl(fallbackImage?.url);
  const fallbackPicture = fallbackUrl
    ? {
        url: fallbackUrl,
        width: fallbackImage?.width || undefined,
        height: fallbackImage?.height || undefined,
        alt: fallbackImage?.alt || title,
      }
    : undefined;
  // An editor-set canonical is honoured only when it is a full URL; a bare
  // slug (one post had "/aeo-for-b2b-saas/") would point search engines at a
  // page that does not exist, so the page's own URL wins.
  const self = path ? new URL(path, baseUrl).toString() : undefined;
  const editorCanonical = meta?.canonicalUrl?.trim();
  const canonical = (() => {
    if (!editorCanonical || !/^https?:\/\//.test(editorCanonical)) return self;
    // A canonical on this site that names a different URL is a typo, not a
    // syndication note: it would hand the page's ranking to a URL that does
    // not exist. Only a canonical on another domain is taken at its word.
    try {
      const target = new URL(editorCanonical);
      const own = new URL(baseUrl);
      if (target.host === own.host || target.host === 'www.wizgrowth.com') return self;
    } catch {
      return self;
    }
    return editorCanonical;
  })();

  // Every page gets a canonical, an OpenGraph block and a Twitter card, even
  // when nothing is filled in the CMS. Previously these were emitted only when
  // an editor had set a canonical or an image, so in practice no page had a
  // canonical and only some blog posts had social images.
  //
  // `absolute` stops the root layout's "%s - Wizgrowth" template appending a
  // second brand suffix to titles that already carry one.
  const base: Metadata = {
    title: { absolute: title },
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
  };

  // Default meta if none provided
  if (!meta) {
    return {
      ...base,
      keywords: [
        'Wizgrowth',
        'Digital Marketing',
        'SEO',
        'Social Media',
        'Content Marketing',
        'Paid Campaigns',
        'Website Design',
        'Website Development',
      ],
      openGraph: {
        title,
        description,
        ...ogKind,
        siteName: 'WizGrowth',
        ...(canonical ? { url: canonical } : {}),
        images: fallbackPicture ? [fallbackPicture] : [{ url: DEFAULT_OG_IMAGE }],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: fallbackPicture ? [fallbackPicture] : [DEFAULT_OG_IMAGE],
      },
    };
  }

  // Find Twitter and Facebook social meta
  const twitterMeta = meta.metaSocial?.find((social) => social.platform === 'twitter');
  const facebookMeta = meta.metaSocial?.find((social) => social.platform === 'facebook');

  const metadata: Metadata = { ...base };

  // Add keywords if present
  if (meta.keywords) {
    metadata.keywords = meta.keywords;
  }

  // Add robots meta if present
  if (meta.metaRobots) {
    metadata.robots = meta.metaRobots;
  }

  // OpenGraph — always emitted. The picture is the SEO tab's, else the page's own fallback
  // (a blog article's cover), else the brand image.
  const facebookImage = typeof facebookMeta?.ogImage === 'object' ? facebookMeta.ogImage : null;
  const metaImage = typeof meta.image === 'object' ? meta.image : null;
  const ogImage = facebookImage || metaImage;

  metadata.openGraph = {
    title: facebookMeta?.ogTitle || title,
    description: facebookMeta?.ogDescription || description,
    ...ogKind,
    siteName: 'WizGrowth',
    ...(canonical ? { url: canonical } : {}),
    images: ogImage?.url
      ? [
          {
            url: getFullImageUrl(ogImage.url) || '',
            width: ogImage.width || undefined,
            height: ogImage.height || undefined,
            alt: ogImage.alt || title,
          },
        ]
      : fallbackPicture
        ? [fallbackPicture]
        : [{ url: DEFAULT_OG_IMAGE }],
  };

  // Twitter — always emitted, so links unfurl with a large card everywhere.
  const twitterImageObj = typeof twitterMeta?.ogImage === 'object' ? twitterMeta.ogImage : null;
  const twitterImage = twitterImageObj || metaImage;

  metadata.twitter = {
    card: 'summary_large_image',
    title: twitterMeta?.ogTitle || title,
    description: twitterMeta?.ogDescription || description,
    images: twitterImage?.url
      ? [getFullImageUrl(twitterImage.url) || '']
      : fallbackPicture
        ? [fallbackPicture]
        : [DEFAULT_OG_IMAGE],
  };

  return metadata;
}
