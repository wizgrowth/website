import { notFound } from 'next/navigation';
import { getMeta } from '@/lib/get-meta';
import { Schema } from '@/app/components/scripts/schema';
import {
  breadcrumbSchema,
  faqSchema,
  fromMeta,
  getPost,
  getRecentPosts,
  postDate,
  schemaList,
  topicOf,
} from '@/app/components/wg';
import { extractHeadings } from './components/richtext/headings';
import { offerFor } from '../constants/offers';
import { articleSchema, crumbsFor, shareImageOf } from '../lib/article';
import {
  Banner,
  Prose,
  RailCta,
  ReadingRail,
  Related,
  type ArticleContent,
} from './components/sections';

export const revalidate = 3600;

type ParamsProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ParamsProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post)
    return {
      title: { absolute: 'Article not found — WizGrowth' },
      robots: { index: false, follow: false },
    };
  return getMeta({
    meta: post?.meta,
    path: `/blog/${slug.trim()}/`,
    fallback: {
      title: post?.title ? `${post.title} — WizGrowth` : undefined,
      description: post?.dek ?? undefined,
    },
    // An article shares as an article: its dates, and its own cover when the SEO tab has no picture.
    article: { publishedTime: postDate(post), modifiedTime: post.updatedAt },
    fallbackImage: shareImageOf(post),
  });
}

export default async function ArticlePage({ params }: ParamsProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  // Only fetched when the editor chose no related posts: the newest others in this topic, topped up.
  const recent =
    (post.relatedPosts ?? []).length > 0
      ? []
      : await getRecentPosts(post.id, topicOf(post).value, 2);

  const content = post.content as ArticleContent;
  const headings = extractHeadings(content);
  const faqs = post.faqs ?? [];
  const offer = offerFor(post);

  // Editors can paste structured data into the SEO tab. When that already holds an Article or
  // FAQPage node, the page must not emit a second one.
  const fromEditor = fromMeta(post.meta?.schema);
  const editorHas = (type: string) =>
    fromEditor.some((item) => {
      const t = (item as { '@type'?: unknown })['@type'];
      return Array.isArray(t) ? t.includes(type) : t === type;
    });

  return (
    <>
      <Schema
        structuredData={schemaList(
          fromEditor,
          breadcrumbSchema(crumbsFor(post)),
          editorHas('Article') ? null : articleSchema(post),
          editorHas('FAQPage') ? null : faqSchema(faqs),
        )}
      />
      <Banner post={post} headings={headings} />
      <div className="container grid grid-cols-1 pb-16 md:pb-24 min-[1280px]:grid-cols-[288px_minmax(0,780px)] min-[1280px]:justify-center min-[1280px]:gap-16">
        <ReadingRail headings={headings} slug={post.slug}>
          <RailCta offer={offer} slug={post.slug} title={post.title} />
        </ReadingRail>
        <Prose post={post} content={content} />
      </div>
      <Related post={post} recent={recent} />
    </>
  );
}

export async function generateStaticParams() {
  return [];
}
