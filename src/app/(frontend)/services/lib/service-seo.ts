import { getMeta } from '@/app/utils/get-meta';
import { breadcrumbSchema, faqSchema, fromMeta, getService, schemaList } from '@/components/wg';

/** What a service detail page says about itself to search engines. One per page, in its `constants/`. */
export type ServicePageSeo = {
  /** The page's address with both slashes, e.g. `/services/seo/`. Builds the canonical. */
  path: string;
  /** The `servicePages` CMS document whose SEO fields override the ones below; null if it has none. */
  cmsSlug: string | null;
  /** The breadcrumb label. */
  name: string;
  title: string;
  description: string;
  /** The design's JSON-LD, emitted as is beside the CMS schema and the breadcrumb list. */
  schema: unknown;
  /** The page's FAQ, shown by its FAQ section and sent as FAQPage schema (unless `schema` already has one). */
  faqs: readonly { question: string; answer: string }[];
};

/** For `generateMetadata`: the CMS document's SEO fields, falling back to the page's own title and description. */
export async function getServiceMetadata(page: ServicePageSeo) {
  const service = page.cmsSlug ? await getService(page.cmsSlug) : undefined;
  return getMeta({
    meta: service?.meta,
    path: page.path,
    fallback: { title: page.title, description: page.description },
  });
}

function hasType(schema: unknown, type: string): boolean {
  if (Array.isArray(schema)) return schema.some((item) => hasType(item, type));
  if (schema && typeof schema === 'object') {
    const node = schema as Record<string, unknown>;
    if (node['@type'] === type) return true;
    if (node['@graph']) return hasType(node['@graph'], type);
  }
  return false;
}

/** For the page's `<Schema>`: the CMS schema, a breadcrumb list (Home, Services, this page), the design's JSON-LD, and the FAQ. */
export async function getServiceStructuredData(page: ServicePageSeo) {
  const service = page.cmsSlug ? await getService(page.cmsSlug) : undefined;
  return schemaList(
    fromMeta(service?.meta?.schema),
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services/' },
      { label: page.name, href: page.path },
    ]),
    page.schema,
    hasType(page.schema, 'FAQPage') ? null : faqSchema([...page.faqs]),
  );
}
