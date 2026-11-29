import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { PageBreadcrumb } from '@/app/components/breadcrumb/page-breadcrumb';
import { getMeta } from '@/lib/get-meta';
import { Schema } from '@/app/components/scripts/schema';
import { breadcrumbSchema, fromMeta, schemaList } from '@/app/components/wg';
import { Booking, Channels, Closing, Hero, NextSteps } from './components';
import { CONTACT_CRUMBS, CONTACT_META, CONTACT_SCHEMA } from './constants/contact';

// Nothing on this page comes from the CMS except its SEO fields; re-rendered hourly, and
// on demand when the contact global is saved in the admin panel.
export const revalidate = 3600;

// generateMetadata and the page both need the contact record; cache() makes it one read
// per request.
const getContactData = cache(async () => {
  const payload = await getPayload({ config });
  return payload.findGlobal({ slug: 'contact' });
});

export async function generateMetadata() {
  const contactData = await getContactData();
  return getMeta({
    meta: contactData?.meta,
    path: CONTACT_META.path,
    fallback: { title: CONTACT_META.title, description: CONTACT_META.description },
  });
}

export default async function ContactPage() {
  const contactData = await getContactData();

  return (
    <>
      <Schema
        structuredData={schemaList(
          fromMeta(contactData?.meta?.schema),
          breadcrumbSchema(CONTACT_CRUMBS),
          CONTACT_SCHEMA,
        )}
      />
      <PageBreadcrumb items={CONTACT_CRUMBS} />
      <Hero />
      <Channels />
      <NextSteps />
      <Booking />
      <Closing />
    </>
  );
}
