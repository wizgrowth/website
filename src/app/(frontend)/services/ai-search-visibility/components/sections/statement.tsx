import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Callout } from '../../../components/kit';

/** "You do not optimise a chatbot.": what AI search visibility is for, on a cream band ending on a dark call-out. */
export function Statement() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            You do not optimise a chatbot.
            <br />
            <Accent>You strengthen the evidence it can find.</Accent>
          </>
        }
        lede={
          <p>
            AI-assisted search experiences pull from many kinds of public information. Our job is to
            make your brand clearer, more useful and better supported across the places those
            systems may retrieve or reference.
          </p>
        }
      />
      <Callout size="sm">
        GEO and AEO are useful industry labels.{' '}
        <span className="text-primary">
          The practical work still depends on strong SEO foundations, clear entities, useful
          content, credible third-party signals and honest measurement.
        </span>
      </Callout>
    </Band>
  );
}
