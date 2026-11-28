import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Callout } from '../kit';

/** "Channels are separate. Growth isn't.": the idea the six services hang from, on a cream band, ending on a dark call-out. */
export function Principle() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Channels are separate.
            <br />
            <Accent>Growth isn’t.</Accent>
          </>
        }
        lede={
          <p>
            A strong campaign cannot rescue a page that does not convert. Great content cannot help
            if nobody finds it. SEO becomes stronger when the brand has authority elsewhere. AI
            visibility depends on the same public evidence buyers use to decide whether to trust
            you.
          </p>
        }
      />
      <Callout size="sm">
        WizGrowth uses specialist services, but plans them against the same commercial question:{' '}
        <span className="text-primary">
          what should make the next qualified customer more likely to find, understand and choose
          the brand?
        </span>
      </Callout>
    </Band>
  );
}
