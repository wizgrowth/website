import { Accent, Band, BandHead } from '@/app/components/band/band';
import { ThemeTiles } from '../../../components/blocks';
import { THEMES } from '../../constants/owners';

/** The six-week outline, a week each. */
export function Outline() {
  return (
    <Band id="curriculum" tone="cream">
      <BandHead
        title={
          <>
            One business.
            <br />
            <Accent>Six focused weeks.</Accent>
          </>
        }
      />
      <ThemeTiles themes={THEMES} />
    </Band>
  );
}
