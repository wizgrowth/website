import { Schema } from '@/app/components/scripts/schema';
import { getServiceMetadata, getServiceStructuredData } from '../lib/service-seo';
import { Closing, Cta, Desk, Evidence, Faq, Hero, Manifesto, Rhythm } from './components';
import { CONTENT_PAGE } from './constants/content';

// The SEO fields come from the `content-marketing` document in the CMS; the
// hourly window lets a save in the admin panel refresh the page on demand.
export const revalidate = 3600;

export function generateMetadata() {
  return getServiceMetadata(CONTENT_PAGE);
}

export default async function ContentMarketingPage() {
  const structuredData = await getServiceStructuredData(CONTENT_PAGE);

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Manifesto />
      <Desk />
      <Evidence />
      <Rhythm />
      <Cta />
      <Faq />
      <Closing />
    </>
  );
}
