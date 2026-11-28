import { Accent, Band, BandHead } from '@/app/components/band/band';
import { BarChartIcon, BookmarkIcon, TargetIcon } from '@/app/components/icons/radix-icons';
import { PointTiles } from '../../../components/kit';
import { HONESTY_POINTS } from '../../constants/seo';

/** "SEO compounds. It does not teleport.": timelines, pricing and what we do and do not promise, on a dark band. */
export function Honesty() {
  return (
    <Band tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            SEO compounds.
            <br />
            <Accent>It does not teleport.</Accent>
          </>
        }
        lede={
          <p>
            Early movement can appear within weeks, but meaningful organic growth normally takes
            longer and depends on the site, competition, authority and how quickly important fixes
            can ship. We set a realistic baseline after the audit rather than promise a ranking date
            before seeing the problem.
          </p>
        }
      />
      <PointTiles
        points={HONESTY_POINTS}
        icons={[BarChartIcon, TargetIcon, BookmarkIcon]}
        surface="dark"
      />
    </Band>
  );
}
