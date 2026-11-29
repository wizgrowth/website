import { Schema } from '@/app/components/scripts/schema';
import { getServiceMetadata, getServiceStructuredData } from '../lib/service-seo';
import {
  AnswerMap,
  Closing,
  Evidence,
  Faq,
  Hero,
  Honesty,
  Loop,
  Scope,
  Statement,
} from './components';
import { AI_PAGE } from './constants/ai';

// The SEO fields come from the `ai-citations` document in the CMS; the hourly
// window lets a save in the admin panel refresh the page on demand.
export const revalidate = 3600;

export function generateMetadata() {
  return getServiceMetadata(AI_PAGE);
}

export default async function AiSearchVisibilityPage() {
  const structuredData = await getServiceStructuredData(AI_PAGE);

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Statement />
      <Evidence />
      <AnswerMap />
      <Loop />
      <Scope />
      <Honesty />
      <Faq />
      <Closing />
    </>
  );
}
