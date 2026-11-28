import { Band, BandHead } from '@/app/components/band/band';
import { ScopeCard } from '../../../components/kit';
import { SCOPE_ITEMS } from '../../constants/seo';

/** "The work behind the rankings.": what is included. */
export function Scope() {
  return (
    <Band>
      <BandHead
        title="The work behind the rankings."
        lede={
          <p>
            AI-search visibility overlaps with SEO, but it is not the same job. Where the
            opportunity is relevant, we structure pages so they are clear, attributable and easy for
            both traditional search systems and AI-assisted search experiences to understand.
          </p>
        }
      />
      <ScopeCard items={SCOPE_ITEMS} />
    </Band>
  );
}
