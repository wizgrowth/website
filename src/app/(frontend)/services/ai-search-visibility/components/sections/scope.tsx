import { Band, BandHead } from '@/app/components/band/band';
import { ScopeCard } from '../../../components/kit';
import { SCOPE_ITEMS } from '../../constants/ai';

/** "The work behind stronger AI visibility.": what is included. */
export function Scope() {
  return (
    <Band>
      <BandHead
        title="The work behind stronger AI visibility."
        lede={
          <p>
            We do not sell llms.txt, special “AI schema”, or guaranteed ChatGPT placement as
            shortcuts. Where a technical file or platform convention is useful, we can implement it
            — but the core work is clearer information, stronger evidence and credible authority.
          </p>
        }
      />
      <ScopeCard items={SCOPE_ITEMS} />
    </Band>
  );
}
