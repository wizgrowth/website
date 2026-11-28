import { PageBreadcrumb } from '@/app/components/breadcrumb/page-breadcrumb';
import { ContactBand } from '@/app/components/contact-band/contact-band';
import { getMeta } from '@/app/utils/get-meta';
import { Schema } from '@/components/scripts/schema';
import { FOUNDER_SCHEMA, breadcrumbSchema, schemaList } from '@/components/wg';
import { Founder, Hero, Story, Values } from './components';
import { ABOUT_CRUMBS, ABOUT_META, ABOUT_SCHEMA } from './constants/about';

export async function generateMetadata() {
  return getMeta({
    path: ABOUT_META.path,
    fallback: { title: ABOUT_META.title, description: ABOUT_META.description },
  });
}

export default function AboutPage() {
  return (
    <>
      <Schema
        structuredData={schemaList(breadcrumbSchema(ABOUT_CRUMBS), ABOUT_SCHEMA, FOUNDER_SCHEMA)}
      />
      <PageBreadcrumb items={ABOUT_CRUMBS} />
      <Hero />
      <Story />
      <Values />
      <Founder />
      <ContactBand />
    </>
  );
}
