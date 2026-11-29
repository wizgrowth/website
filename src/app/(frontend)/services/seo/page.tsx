import { Schema } from '@/app/components/scripts/schema';
import { getServiceMetadata, getServiceStructuredData } from '../lib/service-seo';
import {
  Capabilities,
  Closing,
  Faq,
  Hero,
  Honesty,
  Journey,
  Process,
  Scope,
  Statement,
} from './components';
import { SEO_PAGE } from './constants/seo';

// The SEO fields come from the `seo` document in the CMS; the hourly window
// lets a save in the admin panel refresh the page on demand.
export const revalidate = 3600;

export function generateMetadata() {
  return getServiceMetadata(SEO_PAGE);
}

export default async function SeoPage() {
  const structuredData = await getServiceStructuredData(SEO_PAGE);

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Statement />
      <Capabilities />
      <Journey />
      <Process />
      <Scope />
      <Honesty />
      <Faq />
      <Closing />
    </>
  );
}
