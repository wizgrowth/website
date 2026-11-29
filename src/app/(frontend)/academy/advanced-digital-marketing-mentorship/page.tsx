import { Schema } from '@/app/components/scripts/schema';
import { getAcademyMetadata, getAcademyStructuredData } from '../lib/academy-seo';
import { Closing, Faq, Fees, Fit, Hero, How, Outcomes, Themes } from './components';
import { PAGE } from './constants/mentorship';

export const revalidate = 3600;

const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Academy', href: '/academy/' },
  { label: 'Advanced Digital Marketing Mentorship', href: PAGE.path },
];

export async function generateMetadata() {
  return getAcademyMetadata(PAGE);
}

export default function MentorshipPage() {
  return (
    <>
      <Schema structuredData={getAcademyStructuredData(PAGE, CRUMBS)} />
      <Hero />
      <Fit />
      <How />
      <Themes />
      <Outcomes />
      <Fees />
      <Faq />
      <Closing />
    </>
  );
}
