import { MetadataRoute } from 'next';
import { getPayload } from 'payload';
import config from '@payload-config';
import { SITE_URL as DOMAIN } from '@/app/components/wg/constants';
import { serviceHref } from '@/app/components/wg/services-data';
import { PAGES } from '@/app/constants/pages';

// Refreshed hourly and on every article or service save, so new pages
// appear without a redeploy.
export const revalidate = 3600;

const payload = await getPayload({ config });

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const result = await payload.find({
    collection: 'blogInner',
    // Without this, Payload applies its default limit of 10 and the sitemap
    // silently lists only the ten most recent posts. 0 means no limit.
    limit: 0,
    depth: 0,
    sort: '-createdAt',
    select: { slug: true, updatedAt: true, createdAt: true, hideFromSitemap: true },
  });

  const blogInnerPages: MetadataRoute.Sitemap = result.docs
    // Editors can hide an article from the sitemap in the admin panel.
    .filter((doc) => !doc.hideFromSitemap)
    // Some slugs were saved with surrounding whitespace, which produced
    // sitemap URLs containing a space that 404 for crawlers.
    .map((doc) => ({ ...doc, slug: doc.slug?.trim() }))
    .filter((doc) => Boolean(doc.slug))
    .map(({ slug, updatedAt, createdAt }) => ({
      url: `${DOMAIN}/blog/${slug}/`,
      lastModified: updatedAt || createdAt,
    }));

  // A service page's SEO settings live in the CMS, so its last edit there is its last-modified
  // date. If the table is not there yet (schema behind the code), the pages are listed without one.
  const services = await payload
    .find({
      collection: 'servicePages',
      limit: 0,
      depth: 0,
      select: { slug: true, updatedAt: true, createdAt: true },
    })
    .catch((err: unknown) => {
      console.error('[sitemap] servicePages query failed:', err);
      return { docs: [] as { slug?: string | null; updatedAt?: string; createdAt?: string }[] };
    });
  const edited = new Map(
    services.docs
      .filter((doc) => doc.slug?.trim())
      .map((doc) => [serviceHref(doc.slug!.trim()), doc.updatedAt || doc.createdAt]),
  );

  // Every static page comes from the page registry (src/app/constants/pages.ts).
  const staticPages: MetadataRoute.Sitemap = PAGES.filter((page) => page.sitemap !== false).map(
    (page) => {
      const url = `${DOMAIN}${page.path}`;
      const lastModified = edited.get(page.path);
      return lastModified ? { url, lastModified } : { url };
    },
  );

  return [...staticPages, ...blogInnerPages];
}
