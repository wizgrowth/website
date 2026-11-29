import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { PageBreadcrumb } from '@/app/components/breadcrumb/page-breadcrumb';
import { getMeta } from '@/lib/get-meta';
import { Schema } from '@/app/components/scripts/schema';
import {
  breadcrumbSchema,
  cardData,
  fromMeta,
  getPosts,
  pickFeatured,
  schemaList,
  topicCounts,
} from '@/app/components/wg';
import { BottomCta, Intro, JournalHub, Picks, Spotlight } from './components';
import { BLOG_CRUMBS, BLOG_META, BLOG_SCHEMA } from './constants/blog';

export const revalidate = 3600;

// generateMetadata and the page both need the blog home record; cache() makes it one read per request.
const getBlogHomeData = cache(async () => {
  const payload = await getPayload({ config });
  return payload.findGlobal({ slug: 'blog-home' });
});

export async function generateMetadata() {
  const blogHome = await getBlogHomeData();
  return getMeta({
    meta: blogHome?.meta,
    path: BLOG_META.path,
    fallback: { title: BLOG_META.title, description: BLOG_META.description },
  });
}

export default async function BlogPage() {
  const [blogHome, posts] = await Promise.all([getBlogHomeData(), getPosts()]);
  const spotlight = pickFeatured(posts);
  const picks = posts.filter((p) => p.id !== spotlight?.id).slice(0, 2);

  return (
    <>
      <Schema
        structuredData={schemaList(
          fromMeta(blogHome?.meta?.schema),
          breadcrumbSchema(BLOG_CRUMBS),
          BLOG_SCHEMA,
        )}
      />
      <PageBreadcrumb items={BLOG_CRUMBS} />
      <Intro />
      <JournalHub items={posts.map(cardData)} topics={topicCounts(posts)}>
        {spotlight && <Spotlight post={spotlight} />}
        <Picks posts={picks} />
      </JournalHub>
      <BottomCta />
    </>
  );
}
