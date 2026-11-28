import { Band } from '@/app/components/band/band';
import { Callout } from '../../../components/kit';

/** "Do not publish because the calendar is empty.": the standard, set as the dark call-out that is the band's heading. */
export function Manifesto() {
  return (
    <Band tone="cream">
      <Callout as="h2">
        <span className="text-on-dark-soft">Do not publish because the calendar is empty.</span>{' '}
        <br />
        <span className="text-primary">Publish because the answer is worth keeping.</span>
      </Callout>
    </Band>
  );
}
