import { CANONICAL_ORIGIN } from '@/app/components/wg/constants';

// /robots.txt as a plain-text route, like /llms.txt, and not as app/robots.ts: Next's robots type
// cannot write a Content-Signal line or a comment.
export const revalidate = 3600;

// Search engines and AI assistants are welcome here. Read us, cite us. Each assistant is named,
// and a crawler that has a group of its own ignores the `*` group, so every named group repeats
// the same Disallow lines as `*`: naming a bot never opens the admin, the API or an ad-click copy
// to it.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
  'CCBot',
  'GoogleOther',
  'Claude-Web',
  'anthropic-ai',
  'Applebot',
  'Amazonbot',
  'Meta-ExternalFetcher',
  'FacebookBot',
  'Bytespider',
  'cohere-ai',
  'cohere-training-data-crawler',
  'DuckAssistBot',
  'MistralAI-User',
  'YouBot',
  'Diffbot',
  'AI2Bot',
  'Ai2Bot-Dolma',
  'PetalBot',
  'Timpibot',
  'omgili',
  'omgilibot',
  'ImagesiftBot',
];

// The ad networks add one of these to a link, so each ad click opens a copy of a real page.
// Blocking the copies keeps crawlers on the real pages; the ads still work (Google's ads checker
// reads its own group and ignores `*`). Each is blocked as the first (`?`) and as a later (`&`)
// query parameter. UTM parameters are not blocked: the canonicals already handle them.
const AD_CLICK_PARAMS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'li_fat_id'];

const DISALLOW = [
  '/api/',
  '/admin/',
  ...AD_CLICK_PARAMS.flatMap((param) => [`/*?${param}=`, `/*&${param}=`]),
].map((path) => `Disallow: ${path}`);

// `Allow: /` comes AFTER the Disallow lines. Google and RFC 9309 pick the longest matching rule,
// so the order does not matter to them; a first-match parser (Python's urllib.robotparser, some
// small crawlers) reads `Allow: /` first and would then allow /admin/ and /api/ for every group.
const group = (userAgent: string, ...extra: string[]) =>
  [`User-agent: ${userAgent}`, ...DISALLOW, 'Allow: /', ...extra].join('\n');

const isHidden = () =>
  process.env.VERCEL_ENV === 'preview' ||
  process.env.NEXT_PUBLIC_SITE_DOMAIN === 'https://wizgrowth-staging.vercel.app';

export async function GET() {
  // A preview and the staging site stay out of every search engine and assistant.
  const text = isHidden()
    ? 'User-agent: *\nDisallow: /\n'
    : `# AI tools: a plain-text guide to this site is at ${CANONICAL_ORIGIN}/llms.txt

${[
  group('*', 'Content-Signal: ai-train=yes, search=yes, ai-input=yes'),
  ...AI_CRAWLERS.map((userAgent) => group(userAgent)),
].join('\n\n')}

Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml
`;
  return new Response(text, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
