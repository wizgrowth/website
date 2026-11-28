/**
 * The index's opening: an editorial header, the headline left ("Clearer growth." in coral) and the two lines under
 * it right, the same shape as the other pages. The trail ("Home / Blog") is above it, in `page.tsx`.
 */
export function Intro() {
  return (
    <section aria-labelledby="blog-title" className="py-12 md:py-16">
      <div className="container grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
        <h1 id="blog-title" className="font-serif text-display-xl lg:col-span-7">
          <span className="block">Good ideas.</span>{' '}
          <span className="block text-primary">Clearer growth.</span>
        </h1>
        <p className="max-w-[52ch] text-pretty text-title-md text-body-strong lg:col-span-5 lg:col-start-8">
          Practical thinking on search, content and websites. For the next step your business needs.
        </p>
      </div>
    </section>
  );
}
