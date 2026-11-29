import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import type { ServicePage } from '@/payload-types';

// A service page's CMS document holds its SEO settings (src/collections/service-pages.ts).
// A query that fails because the database schema is behind the code must not take the build
// down: the page renders with its fallback metadata and ISR fills it in once the migration has run.
function schemaBehind(err: unknown) {
  console.error('[servicePages] query failed; rendering without services:', err);
  return [] as ServicePage[];
}

// Two services were renamed in the redesign; their CMS documents keep the
// old slug (the admin panel and the SEO fields), the pages live at the new
// addresses, and next.config.mjs redirects the old ones.
const RENAMED: Record<string, string> = {
  'ai-citations': 'ai-search-visibility',
  'performance-marketing': 'demand-generation',
};

/** The live address of a service, given its CMS slug. */
export function serviceHref(slug: string) {
  return `/services/${RENAMED[slug] ?? slug}/`;
}

/** One service's CMS document, by slug: one query per request, shared by the page and its metadata. */
export const getService = cache(async (slug: string): Promise<ServicePage | undefined> => {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: 'servicePages',
      where: { slug: { equals: slug } },
      limit: 1,
    });
    return result.docs[0];
  } catch (err) {
    schemaBehind(err);
    return undefined;
  }
});
