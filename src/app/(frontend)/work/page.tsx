import { PageBreadcrumb } from '@/app/components/breadcrumb/page-breadcrumb';
import { ContactBand } from '@/app/components/contact-band/contact-band';
import { getMeta } from '@/lib/get-meta';
import { Schema } from '@/app/components/scripts/schema';
import { breadcrumbSchema, schemaList } from '@/app/components/wg';
import { CaseStudy, Chapters, Flagship, Hero } from './components';
import { WORK_CRUMBS, WORK_META } from './constants/work';

export async function generateMetadata() {
  return getMeta({
    path: WORK_META.path,
    fallback: { title: WORK_META.title, description: WORK_META.description },
  });
}

export default function WorkPage() {
  return (
    <>
      <Schema structuredData={schemaList(breadcrumbSchema(WORK_CRUMBS))} />
      <PageBreadcrumb items={WORK_CRUMBS} />
      <Hero />
      <Flagship />
      <Chapters />
      <CaseStudy />
      <ContactBand />
    </>
  );
}
