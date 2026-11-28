import { Accent, Band, BandHead } from '@/app/components/band/band';
import { BarChartIcon, LockClosedIcon, RulerSquareIcon } from '@/app/components/icons/radix-icons';
import { PointTiles } from '../../../components/kit';
import { HONESTY_POINTS } from '../../constants/ai';

/** "Useful labels. No magic switch.": what GEO and AEO mean here, and what we do and do not promise, on a dark band. */
export function Honesty() {
  return (
    <Band tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            Useful labels.
            <br />
            <Accent>No magic switch.</Accent>
          </>
        }
        lede={
          <p>
            AI Search Visibility is the clearest buyer-facing name for this work. GEO and AEO are
            useful supporting terms, but the foundations still overlap heavily with good SEO:
            crawlability, clear entities, useful content, evidence, authority and measurement.
          </p>
        }
      />
      <PointTiles
        points={HONESTY_POINTS}
        icons={[LockClosedIcon, BarChartIcon, RulerSquareIcon]}
        surface="dark"
      />
    </Band>
  );
}
