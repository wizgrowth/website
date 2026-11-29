import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { Schema } from '@/app/components/scripts/schema';
import { Audiences, Closing, Courses, Difference, Hero, Proof, Trainer } from './components';
import { PAGE } from './constants/hub';
import { getAcademyMetadata, getAcademyStructuredData } from './lib/academy-seo';

// Re-rendered hourly, and on demand when the academy global is saved in the admin panel. Only the
// SEO fields come from the CMS; the page itself is the approved design.
export const revalidate = 3600;

// generateMetadata and the page both need the academy record; cache() makes it one read per request.
const getAcademyData = cache(async () => {
  const payload = await getPayload({ config });
  return payload.findGlobal({ slug: 'academy' });
});

const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Academy', href: '/academy/' },
];

export async function generateMetadata() {
  const academy = await getAcademyData();
  return getAcademyMetadata(PAGE, academy?.meta);
}

export default async function AcademyPage() {
  const academy = await getAcademyData();

  return (
    <>
      <Schema structuredData={getAcademyStructuredData(PAGE, CRUMBS, academy?.meta?.schema)} />
      <Hero />
      <Audiences />
      <Courses />
      <Difference />
      <Trainer />
      <Proof />
      <Closing />
    </>
  );
}
