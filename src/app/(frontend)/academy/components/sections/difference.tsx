import { Card } from '@/app/components/ui/card';
import { BatchArt, FeesArt, ReviewArt, SiteArt } from '../academy-art';
import { Accent, Band, BandHead } from '@/app/components/band/band';
import { DIFFERENCES } from '../../constants/hub';

const ART = [
  <SiteArt key="s" />,
  <ReviewArt key="r" />,
  <BatchArt key="b" />,
  <FeesArt key="f" />,
] as const;

/** "Why WizGrowth": what is different about how it is taught, on a dark band: four elevated tiles with a drawing each. */
export function Difference() {
  return (
    <Band id="difference" tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            Learn by <Accent>doing the work.</Accent>
          </>
        }
        lede={
          <p>
            Most digital marketing courses teach modules and finish with a certificate. WizGrowth
            focuses on the part AI changed most: how people find businesses through Google, ChatGPT,
            Perplexity and AI Overviews — and how to build content that gets found.
          </p>
        }
      />
      <ol
        role="list"
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4"
      >
        {DIFFERENCES.map((row, index) => (
          <li key={row.title} className="grid">
            <Card
              variant="dark-elevated"
              className="grid content-start justify-items-center gap-8 p-6 text-center md:p-8"
            >
              <div aria-hidden="true" className="grid h-24 place-items-center">
                {ART[index]}
              </div>
              <div className="grid justify-items-center gap-2">
                <h3 className="text-title-md">{row.title}</h3>
                <p className="text-body-md text-on-dark-soft">{row.copy}</p>
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </Band>
  );
}
