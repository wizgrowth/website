import { Accent, Band, BandHead } from '@/app/components/band/band';
import { NumberTiles } from '../../../components/blocks';
import { OUTCOMES } from '../../constants/mentorship';

/** "What you leave with": four documents that prove you can lead. */
export function Outcomes() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Work that proves <Accent>you can lead.</Accent>
          </>
        }
        lede={
          <p>
            A documented growth plan for a real business, ranking and traffic results, a working
            measurement stack, and the vocabulary to discuss strategy with a founder or CMO.
          </p>
        }
      />
      <NumberTiles items={OUTCOMES} />
    </Band>
  );
}
