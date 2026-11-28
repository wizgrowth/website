import { Band } from '@/app/components/band/band';
import { Callout } from '../../../components/kit';

/** "Every section should answer one question": the page's rule, as the dark call-out on a cream band; the sentence is the band's `h2`. */
export function Principle() {
  return (
    <Band tone="cream">
      <Callout as="h2">
        Every section should answer one question:{' '}
        <span className="text-primary">what should the visitor understand or do next?</span>
      </Callout>
    </Band>
  );
}
