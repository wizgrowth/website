import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { getMeta } from '@/lib/get-meta';
import { Schema } from '@/app/components/scripts/schema';
import {
  ORGANIZATION_SCHEMA,
  WEBSITE_SCHEMA,
  faqSchema,
  fromMeta,
  schemaList,
} from '@/app/components/wg';
import {
  Academy,
  Approach,
  Closing,
  Expertise,
  Faq,
  Hero,
  Statement,
} from './_homepage/components';
import { HOME_FAQS } from './_homepage/constants/faqs';

// Nothing on this page comes from the CMS except its SEO fields; the hourly window
// matches the other pages and lets a save in the admin panel refresh it on demand.
export const revalidate = 3600;

// generateMetadata and the page both need the home page's CMS record; cache() makes
// it one read per request.
const getHomePageData = cache(async () => {
  const payload = await getPayload({ config });
  return payload.findGlobal({ slug: 'homepage' });
});

export async function generateMetadata() {
  const homePageData = await getHomePageData();
  return getMeta({
    meta: homePageData?.meta,
    path: '/',
    fallback: {
      title: 'WizGrowth — Great brands. Bigger futures.',
      description:
        'Get found. Get chosen. Keep growing. WizGrowth brings search, demand and AI visibility together to move your brand forward — from Kochi, Kerala.',
    },
  });
}

export default async function HomePage() {
  const homePageData = await getHomePageData();
  const structuredData = schemaList(
    fromMeta(homePageData?.meta?.schema),
    ORGANIZATION_SCHEMA,
    WEBSITE_SCHEMA,
    faqSchema([...HOME_FAQS]),
  );

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Statement />
      <Expertise />
      <Approach />
      <Academy />
      <Faq />
      <Closing />
    </>
  );
}
