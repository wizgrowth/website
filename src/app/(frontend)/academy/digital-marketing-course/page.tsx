import { Schema } from '@/app/components/scripts/schema';
import { getAcademyMetadata, getAcademyStructuredData } from '../lib/academy-seo';
import { Closing, Curriculum, Faq, Fees, Fit, Hero, Outcomes, Tools } from './components';
import { PAGE } from './constants/course';

export const revalidate = 3600;

const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Academy', href: '/academy/' },
  { label: 'Digital Marketing Course with AI', href: PAGE.path },
];

export async function generateMetadata() {
  return getAcademyMetadata(PAGE);
}

export default function CoursePage() {
  return (
    <>
      <Schema structuredData={getAcademyStructuredData(PAGE, CRUMBS)} />
      <Hero />
      <Fit />
      <Outcomes />
      <Curriculum />
      <Tools />
      <Fees />
      <Faq />
      <Closing />
    </>
  );
}
