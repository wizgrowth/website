import { getMeta, type MetaData } from '@/app/utils/get-meta';
import { breadcrumbSchema, fromMeta, schemaList } from '@/components/wg';

/** What an academy page says about itself to search engines. One per page, in its `constants/`. */
export type AcademyPageSeo = {
  /** The page's address with both slashes. Builds the canonical. */
  path: string;
  title: string;
  description: string;
  /** The design's JSON-LD (a `@graph`), emitted as is beside the breadcrumb list. */
  schema: unknown;
};

/** For `generateMetadata`. `meta` is the CMS record's SEO fields, when the page has a record (only the hub does). */
export function getAcademyMetadata(page: AcademyPageSeo, meta?: MetaData) {
  return getMeta({
    meta,
    path: page.path,
    fallback: { title: page.title, description: page.description },
  });
}

/** For the page's `<Schema>`: anything pasted into the CMS schema field, the breadcrumb list, then the design's JSON-LD. */
export function getAcademyStructuredData(
  page: AcademyPageSeo,
  crumbs: { label: string; href: string }[],
  cmsSchema?: unknown,
) {
  return schemaList(fromMeta(cmsSchema), breadcrumbSchema(crumbs), page.schema);
}
