/**
 * The opening: an editorial header, the headline left and the honest framing right (the same measure as the
 * About and Contact pages). The flagship engagement, the page's centrepiece, follows.
 */
export function Hero() {
  return (
    <section aria-labelledby="work-title" className="py-12 md:py-16">
      <div className="container grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
        <h1
          id="work-title"
          className="max-w-[18ch] text-balance font-serif text-display-xl lg:col-span-7"
        >
          The work behind the method
        </h1>
        <p className="max-w-[52ch] text-pretty text-title-md text-body-strong lg:col-span-5 lg:col-start-8">
          WizGrowth is a young agency built on a working practitioner’s track record. Until client
          case studies clear review, here’s the honest version: where the method comes from, and
          what it has already built.
        </p>
      </div>
    </section>
  );
}
