import { Schema } from '@/app/components/scripts/schema';
import { getServiceMetadata, getServiceStructuredData } from '../lib/service-seo';
import { Closing, ClosingCta, Faq, Hero, Loop, Platforms, Principle, Rhythm } from './components';
import { SOCIAL_PAGE } from './constants/social';

// The SEO fields come from the `social-media-marketing` document in the CMS; the
// hourly window lets a save in the admin panel refresh the page on demand.
export const revalidate = 3600;

export function generateMetadata() {
  return getServiceMetadata(SOCIAL_PAGE);
}

export default async function SocialMediaMarketingPage() {
  const structuredData = await getServiceStructuredData(SOCIAL_PAGE);

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Principle />
      <Rhythm />
      <Loop />
      <Platforms />
      <ClosingCta />
      <Faq />
      <Closing />
    </>
  );
}
