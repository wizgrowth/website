import { Schema } from '@/app/components/scripts/schema';
import { getServiceMetadata, getServiceStructuredData } from '../lib/service-seo';
import { Closing, Economics, Faq, Hero, Method, Principle, Proof, TestRoom } from './components';
import { DEMAND_PAGE } from './constants/demand';

// The SEO fields come from the `performance-marketing` document in the CMS; the
// hourly window lets a save in the admin panel refresh the page on demand.
export const revalidate = 3600;

export function generateMetadata() {
  return getServiceMetadata(DEMAND_PAGE);
}

export default async function DemandGenerationPage() {
  const structuredData = await getServiceStructuredData(DEMAND_PAGE);

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Principle />
      <Economics />
      <TestRoom />
      <Method />
      <Proof />
      <Faq />
      <Closing />
    </>
  );
}
