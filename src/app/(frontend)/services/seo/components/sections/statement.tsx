import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Callout } from '../../../components/kit';

/** "Traffic is not the goal.": what SEO is for, on a cream band ending on a dark call-out. */
export function Statement() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Traffic is not the goal.
            <br />
            <Accent>Being found at the right moment is.</Accent>
          </>
        }
        lede={
          <p>
            People search because they need to solve something. Good SEO makes your business visible
            for those moments, gives them a useful answer, and removes friction between discovery
            and enquiry.
          </p>
        }
      />
      <Callout size="sm">
        That means we do not report a keyword win in isolation.{' '}
        <span className="text-primary">
          We connect technical health, search intent, content, local presence and authority to the
          commercial actions that matter.
        </span>
      </Callout>
    </Band>
  );
}
