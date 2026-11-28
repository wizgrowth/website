/**
 * The opening: an editorial header, the headline left and the one promise every channel shares right (the same
 * width as the paragraph under the headline on the About page). The channels, the page's centrepiece, follow.
 */
export function Hero() {
  return (
    <section aria-labelledby="contact-title" className="py-12 md:py-16">
      <div className="container grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
        <h1
          id="contact-title"
          className="max-w-[18ch] text-balance font-serif text-display-xl lg:col-span-7"
        >
          Tell us what you’re trying to grow
        </h1>
        <p className="max-w-[52ch] text-pretty text-title-md text-body-strong lg:col-span-5 lg:col-start-8">
          Three ways in — WhatsApp is fastest in our market, and we treat it that way. Whichever
          channel you pick, the first step is the same: a free thirty-minute growth call where we
          look at your numbers and tell you what we’d fix first.
        </p>
      </div>
    </section>
  );
}
