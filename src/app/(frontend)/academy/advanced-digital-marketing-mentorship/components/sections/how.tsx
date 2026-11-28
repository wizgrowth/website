import { Medallion } from '@/app/components/pattern/medallion';
import { Accent, Band } from '@/app/components/band/band';

/**
 * "How it works": the same method, a harder track, three private calls and the monthly mentorship. On a dark band, the
 * way the Tools band is built: the text in the left columns and a `niches` medallion half off the right edge in the
 * space the text leaves empty (the signature pattern system: a medallion behind, never a free-standing strip; the
 * pattern's one use: see the registry). On phones it sits below the text.
 */
export function How() {
  return (
    <Band tone="dark" className="relative isolate overflow-clip">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Medallion
          tone="dark"
          kind="niches"
          size={20}
          className="-bottom-64 -right-24 w-[340px] opacity-70 lg:bottom-auto lg:right-0 lg:top-1/2 lg:w-[620px] lg:-translate-y-1/2 lg:translate-x-1/3"
        />
      </div>
      <div className="grid gap-12 lg:max-w-[58%]">
        <h2 className="text-balance font-serif text-display-lg">
          Same method.
          <br />
          <Accent>Harder track.</Accent>
        </h2>
        <div className="grid gap-4 text-pretty text-title-md text-on-dark-soft">
          <p>
            You join the 12-week Digital Marketing Course with AI but apply it to a real employer,
            client or personal website. Your week-five audit is complete, your content operation is
            larger, and your capstone is judged on movement in rankings and traffic, not setup.
          </p>
          <p>
            You also get three private 30-minute calls in weeks 4, 8 and 12. After the course, the
            mentorship continues month to month with two group sessions and one private call each
            month.
          </p>
        </div>
      </div>
    </Band>
  );
}
