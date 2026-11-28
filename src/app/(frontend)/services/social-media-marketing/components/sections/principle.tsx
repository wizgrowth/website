import { Band } from '@/app/components/band/band';
import { Callout } from '../../../components/kit';

/** "A feed is not a strategy. A repeatable conversation is.": the page's one-line principle, set as the dark call-out that is the band's heading. */
export function Principle() {
  return (
    <Band tone="cream">
      <Callout as="h2">
        <span className="text-on-dark-soft">A feed is not a strategy.</span> <br />
        <span className="text-primary">A repeatable conversation is.</span>
      </Callout>
    </Band>
  );
}
