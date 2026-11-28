import { Accent, Band, BandHead } from '@/app/components/band/band';
import { ThemeTiles } from '../../../components/blocks';
import { THEMES } from '../../constants/mentorship';

/** The six months of mentorship, a theme each, on a cream band. */
export function Themes() {
  return (
    <Band id="themes">
      <BandHead
        title={
          <>
            Six months to build <Accent>range.</Accent>
          </>
        }
      />
      <ThemeTiles themes={THEMES} />
    </Band>
  );
}
