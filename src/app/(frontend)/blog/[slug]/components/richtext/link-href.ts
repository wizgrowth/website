import { CANONICAL_ORIGIN } from '@/app/components/wg/constants';

// The site's own hosts: the canonical host and the same host without "www." (so both
// https://www.wizgrowth.com/… and https://wizgrowth.com/… count as internal). Derived from the
// canonical origin, never typed here.
const SITE_HOST = new URL(CANONICAL_ORIGIN).host;
const SITE_HOSTS = new Set([SITE_HOST, SITE_HOST.replace(/^www\./, '')]);

const ABSOLUTE = /^(https?:\/\/)([^/?#]*)([\s\S]*)$/i; // scheme, host, then the path/query/hash as typed
const FILE_EXTENSION = /\.[A-Za-z0-9]+$/;

/**
 * The address an article's link is rendered with. The site uses `trailingSlash: true`, so an internal
 * link typed without its closing slash costs a 308 redirect; this adds the slash at render time, and
 * stored content is never touched. Rules, in order:
 *
 * 1. Anything that is not http(s) or a root-relative path is left as typed (`#jump`, `mailto:`, `tel:`,
 *    `//host/path`, `blog/post`).
 * 2. An address on another host is left as typed.
 * 3. `https://www.wizgrowth.com/…` and `https://wizgrowth.com/…` are internal (so is `http://` on those
 *    hosts); the scheme and host stay as typed.
 * 4. A path under `/api/` and a path whose last segment has a file extension are left as typed.
 * 5. Otherwise the path gains a trailing slash if it lacks one; `?query` and `#hash` are kept as typed.
 */
export function normaliseLinkHref(href: string): string {
  let origin = '';
  let rest = href;

  const absolute = ABSOLUTE.exec(href);
  if (absolute) {
    if (!SITE_HOSTS.has(absolute[2].toLowerCase())) return href;
    origin = absolute[1] + absolute[2];
    rest = absolute[3];
  } else if (!href.startsWith('/') || href.startsWith('//')) {
    return href;
  }

  const cut = rest.search(/[?#]/);
  const path = cut === -1 ? rest : rest.slice(0, cut);
  const tail = cut === -1 ? '' : rest.slice(cut);

  if (path === '/api' || path.startsWith('/api/')) return href;
  if (FILE_EXTENSION.test(path.slice(path.lastIndexOf('/') + 1))) return href;

  return path.endsWith('/') ? href : `${origin}${path}/${tail}`;
}
