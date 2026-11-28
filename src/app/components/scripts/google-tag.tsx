import Script from 'next/script';

const GTM_ID = 'GTM-5VR52CQZ';

// Google Tag Manager, loaded once the page has finished loading rather than
// as a high-priority preload during the first paint. The container pulls in
// gtag, the Meta Pixel and two more tags (about 600 KB and three seconds of
// phone CPU), and it was being fetched ahead of the page's own stylesheet.
// Events still reach the container: the dataLayer exists from the start and
// the page-view fires when GTM arrives, a second or two later on a phone.
//
// The tag is two pieces because they belong in different places in the
// document. Rendering either one as a direct child of <html>, which is where
// they used to sit, is invalid HTML and breaks hydration.

// Goes in <head>. A plain inline script rather than next/script's
// beforeInteractive: that strategy renders a <script> that has to sit outside
// <body>, which React rejects, and it only runs once Next has booted. This one
// is in the server HTML and runs first, so the dataLayer really does exist
// from the start.
export function GoogleTagDataLayer() {
  return (
    <script
      id="gtm-datalayer"
      dangerouslySetInnerHTML={{
        __html: `window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`,
      }}
    />
  );
}

// Goes in <body>. lazyOnload injects the GTM script after the window load
// event, so where it renders does not affect when it runs.
export function GoogleTag() {
  return (
    <Script
      id="gtm"
      strategy="lazyOnload"
      src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
    />
  );
}
