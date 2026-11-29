import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { getMeta } from '@/lib/get-meta';
import { Schema } from '@/app/components/scripts/schema';
import { breadcrumbSchema, fromMeta, schemaList } from '@/app/components/wg';
import { Chooser, Closing, Hero, Principle, Services, System } from './components';
import { HUB_META, HUB_PATH, HUB_SCHEMA } from './constants/hub';

// The hub's SEO fields come from the `services` global in the CMS; the hourly
// window lets a save in the admin panel refresh the page on demand.
export const revalidate = 3600;

// generateMetadata and the page both need the CMS record; cache() makes it one read per request.
const getServicesPageData = cache(async () => {
  const payload = await getPayload({ config });
  return payload.findGlobal({ slug: 'services' });
});

export async function generateMetadata() {
  const servicesPageData = await getServicesPageData();
  return getMeta({ meta: servicesPageData?.meta, path: HUB_PATH, fallback: HUB_META });
}

export default async function ServicesPage() {
  const servicesPageData = await getServicesPageData();
  const structuredData = schemaList(
    fromMeta(servicesPageData?.meta?.schema),
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Services', href: HUB_PATH },
    ]),
    HUB_SCHEMA,
  );

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Principle />
      <Services />
      <Chooser />
      <System />
      <Closing />
    </>
  );
}
