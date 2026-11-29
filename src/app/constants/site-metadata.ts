// Site-wide metadata, exported by the root layout. Keep it in one place: the verification tags
// below un-verify the property if they go missing.
export const SITE_METADATA = {
  // Without this, relative OpenGraph and canonical URLs cannot be resolved
  // to absolute ones and Next drops them.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_DOMAIN || 'https://www.wizgrowth.com'),
  // Google Search Console site verification. Next renders this as
  // <meta name="google-site-verification" ...> in <head> on every page.
  verification: {
    google: 'IAx8CcrOEudLEtLPONFG4hag5hWp7ZEaNsmVIJEXxhE',
    // Bing Webmaster Tools, rendered as <meta name="msvalidate.01">.
    other: { 'msvalidate.01': '1DA598EE78DB145F1EF2F15B2BFE7E83' },
  },
  title: {
    default: 'WizGrowth — Great brands. Bigger futures.',
    template: '%s — WizGrowth',
  },
  description:
    'WizGrowth brings search, demand and AI visibility together to move your brand forward. A growth marketing agency and academy in Kochi, Kerala.',
  // Full-length snippets and large image previews are what AI Overviews and
  // Discover need; a page that must stay out of the index sets its own robots.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'WizGrowth',
  },
};
