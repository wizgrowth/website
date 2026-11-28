import { Medallion } from '@/app/components/pattern/medallion';
import { Accent, Band } from '@/app/components/band/band';

/**
 * "How it runs": a small group, one live session a week, your own business on screen. On a dark band built like the
 * Tools band: the text on the left, a `hexagrams` medallion half off the right edge in the space it leaves empty (the
 * signature pattern system: a medallion behind, never a free-standing strip; the pattern's one use: see the
 * registry). On phones it sits below the text.
 */
export function How() {
  return (
    <Band tone="dark" className="relative isolate overflow-clip">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Medallion
          tone="dark"
          kind="hexagrams"
          size={30}
          className="-bottom-64 -right-24 w-[340px] opacity-70 lg:bottom-auto lg:right-0 lg:top-1/2 lg:w-[620px] lg:-translate-y-1/2 lg:translate-x-1/3"
        />
      </div>
      <div className="grid gap-12 lg:max-w-[58%]">
        <h2 className="text-balance font-serif text-display-lg">
          Small group.
          <br />
          <Accent>Your business on screen.</Accent>
        </h2>
        <div className="grid gap-4 text-pretty text-title-md text-on-dark-soft">
          <p>
            One live two-hour session a week, on an evening or weekend, with a WhatsApp group
            between sessions. Every week you apply the session to your own business and get feedback
            the next time.
          </p>
          <p>Ten owners per batch means every business gets looked at.</p>
        </div>
      </div>
    </Band>
  );
}
