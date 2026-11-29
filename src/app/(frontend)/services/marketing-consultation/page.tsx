import { Schema } from '@/app/components/scripts/schema';
import { getServiceMetadata, getServiceStructuredData } from '../lib/service-seo';
import { Closing, Faq, Hero, Included, Options, Plan, Process, Who, Why } from './components';
import { CONSULT_PAGE } from './constants/consult';

// This page has no `servicePages` CMS document, so its title and description are
// the page's own; the hourly window keeps the page cached but fresh.
export const revalidate = 3600;

export function generateMetadata() {
  return getServiceMetadata(CONSULT_PAGE);
}

export default async function MarketingConsultationPage() {
  const structuredData = await getServiceStructuredData(CONSULT_PAGE);

  return (
    <>
      <Schema structuredData={structuredData} />
      <Hero />
      <Who />
      <Plan />
      <Process />
      <Included />
      <Options />
      <Why />
      <Faq />
      <Closing />
    </>
  );
}
