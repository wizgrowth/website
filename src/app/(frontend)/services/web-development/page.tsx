import { Schema } from '@/app/components/scripts/schema';
import { getServiceMetadata, getServiceStructuredData } from '../lib/service-seo';
import { Anatomy, Closing, Cta, Decision, Faq, Hero, Principle, Stack } from './components';
import { WEB_PAGE } from './constants/web';

// The SEO fields come from the `web-development` document in the CMS; the
// hourly window lets a save in the admin panel refresh the page on demand.
export const revalidate = 3600;

export function generateMetadata() {
  return getServiceMetadata(WEB_PAGE);
}

export default async function WebDevelopmentPage() {
  const structuredData = await getServiceStructuredData(WEB_PAGE);

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Principle />
      <Anatomy />
      <Stack />
      <Decision />
      <Cta />
      <Faq />
      <Closing />
    </>
  );
}
