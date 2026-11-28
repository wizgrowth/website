// The enquiry's analytics: four events to the Tag Manager data layer, with the field names the old
// blog script used (`event`, `article` = where the click came from, `topic` = the goal the button
// preselected, `channel` on send), so existing triggers and reports keep working.
// No name, email, phone, website or message text is ever sent: only the source, the goal and the channel.

type EnquiryEvent = 'enquiry_cta_click' | 'enquiry_open' | 'enquiry_start' | 'enquiry_send';

// What the visitor clicked, held until the dialog is used. Browser only: these functions are called
// from event handlers.
let source = 'site';
let topic = 'unsure';
let started = false;

function track(event: EnquiryEvent, extra: Record<string, unknown> = {}) {
  const detail = { event, article: source, topic, ...extra };
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(detail);
  document.dispatchEvent(new CustomEvent('wg:analytics', { detail }));
}

/**
 * Where an enquiry opened from, when the button did not say: the blog is "journal" (as before), the
 * home page is "home", any other page is its path without the slashes (`services/seo`).
 */
export function sourceFromPath(pathname: string): string {
  if (pathname === '/blog' || pathname.startsWith('/blog/')) return 'journal';
  const path = pathname.replace(/^\/+|\/+$/g, '');
  return path || 'home';
}

/** A button was clicked and the dialog is opening: `enquiry_cta_click`, then `enquiry_open`. */
export function trackEnquiryOpen(options: { source?: string; goal?: string }) {
  source = options.source || sourceFromPath(window.location.pathname);
  topic = options.goal || 'unsure';
  track('enquiry_cta_click');
  track('enquiry_open');
}

/** The first real keystroke in the dialog on this page: `enquiry_start`, once. */
export function trackEnquiryStart() {
  if (started) return;
  started = true;
  track('enquiry_start');
}

/** The visitor chose WhatsApp, email or copy: `enquiry_send` with the channel. */
export function trackEnquirySend(channel: 'whatsapp' | 'email' | 'copy') {
  track('enquiry_send', { channel });
}
