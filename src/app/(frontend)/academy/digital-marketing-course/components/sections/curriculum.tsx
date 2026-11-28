import { Accent, Band, BandHead } from '@/app/components/band/band';
import { ChapterList } from '../../../components/chapters';
import { CHAPTERS } from '../../constants/course';

/** The syllabus: three chapters of four weeks, each opening to show its weeks. */
export function Curriculum() {
  return (
    <Band id="curriculum" tone="cream">
      <BandHead
        title={
          <>
            12 weeks.
            <br />
            <Accent>Three chapters.</Accent>
          </>
        }
        lede={
          <p>
            The full syllabus stays available without putting twelve competing cards on the page.
            Open a chapter to see each week and the work you ship.
          </p>
        }
      />
      <ChapterList chapters={CHAPTERS} />
    </Band>
  );
}
