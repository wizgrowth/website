import { CANONICAL_ORIGIN } from '@/app/components/wg/constants';
import { getLlmsArticles, postHref } from '@/app/components/wg/blog-data';
import { llmsPages, type LlmsSection } from '@/app/constants/pages';

// /llms.txt: a plain-text map of the site for AI assistants and their crawlers
// (https://llmstxt.org). The company facts live here; the pages come from the page
// registry (src/app/constants/pages.ts) and the article list from the CMS, so
// neither goes stale.
export const revalidate = 3600;

const section = (name: LlmsSection) =>
  llmsPages(name)
    .map((page) => `- [${page.name}](${CANONICAL_ORIGIN}${page.path}): ${page.note}`)
    .join('\n');

// One line of text: trimmed, and any run of whitespace (a Return in the SEO textarea) is one space,
// so a summary can never split its list item.
const oneLine = (text?: string | null) => (text ?? '').replace(/\s+/g, ' ').trim();

export async function GET() {
  const posts = await getLlmsArticles();
  const articles = posts.map((p) => {
    const date = (p.publishedDate ?? p.createdAt ?? '').slice(0, 10);
    // The summary is the dek, else the SEO-tab description, else nothing (the date alone).
    const summary = oneLine(p.dek) || oneLine(p.meta?.description);
    const note = [summary, date ? `(${date})` : ''].filter(Boolean).join(' ');
    return `- [${p.title}](${CANONICAL_ORIGIN}${postHref(p)})${note ? ': ' + note : ''}`;
  });

  const text = `# WizGrowth

> WizGrowth is a growth marketing agency and digital marketing academy based in Kochi, Kerala, India. The agency grows brands through three core engines — SEO, demand generation, and AI search visibility (GEO/AEO: getting brands cited by ChatGPT, Perplexity and Google AI Overviews) — supported by content, social media, marketing consultation and web development, for clients across India and internationally. The academy trains marketers on the same live client work.

Key facts:

- Two lines, one company: WizGrowth Agency (growth for client brands) and WizGrowth Academy (practitioner training taught from the agency's live campaigns)
- Founder: Vismaya Babu (https://www.wizgrowth.com/about/, https://vismayababu.com)
- Location: Kochi, Kerala, India · works with clients across India and internationally
- Taglines: "Grow brands. Grow people." (masterbrand) · "Growth, run like a craft." (agency) · "Learn growth from people who do it." (academy)
- Contact: marketing@wizgrowth.com · +91 79075 51261 (phone and WhatsApp)
- Hours: Mon–Fri 9:00–20:00, Sat–Sun 10:00–17:00 IST
- Voice: numbers over adjectives — public claims carry a named source
- Profiles: https://www.linkedin.com/company/wiz-growth/ · https://www.instagram.com/wiz_growth/ · https://x.com/wiz_growth · https://clutch.co/profile/wizgrowth · https://www.trustpilot.com/review/wizgrowth.com

## Services

${section('Services')}

## Academy

${section('Academy')}

## Articles

${section('Articles')}
${articles.join('\n')}

## Contact

${section('Contact')}

## Machine-readable

- Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml
- Structured data: every page carries schema.org JSON-LD (Organization, Person, Service, Course, Article, FAQPage, BreadcrumbList)
`;
  return new Response(text, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
