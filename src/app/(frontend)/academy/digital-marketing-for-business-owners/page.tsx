import { Schema } from '@/app/components/scripts/schema';
import { getAcademyMetadata, getAcademyStructuredData } from '../lib/academy-seo';
import { Changes, Closing, Faq, Fees, Fit, Hero, How, Outline } from './components';
import { PAGE } from './constants/owners';

export const revalidate = 3600;

const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Academy', href: '/academy/' },
  { label: 'Digital Marketing for Business Owners', href: PAGE.path },
];

export async function generateMetadata() {
  return getAcademyMetadata(PAGE);
}

export default function BusinessOwnersPage() {
  return (
    <>
      <Schema structuredData={getAcademyStructuredData(PAGE, CRUMBS)} />
      <Hero />
      <Fit />
      <Changes />
      <Outline />
      <How />
      <Fees />
      <Faq />
      <Closing />
    </>
  );
}
