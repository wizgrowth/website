import { Accent, Band, BandHead } from '@/app/components/band/band';
import { StepTiles } from '../../../components/kit';
import { JOURNEY_STEPS } from '../../constants/seo';

/** "From a question to an enquiry.": the five steps a search has to get through, on a dark band. */
export function Journey() {
  return (
    <Band tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            From a question
            <br />
            <Accent>to an enquiry.</Accent>
          </>
        }
        lede={
          <p>
            SEO works when every step helps the buyer move forward — not when a page merely reaches
            a position.
          </p>
        }
      />
      <StepTiles steps={JOURNEY_STEPS} surface="dark" />
    </Band>
  );
}
