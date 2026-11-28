import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { ECONOMICS } from '../../constants/demand';
import { ClickArt, LeadArt, MediaArt, PageArt, PipelineArt } from '../demand-art';

const STATIONS = [MediaArt, ClickArt, PageArt, LeadArt, PipelineArt];

/**
 * "Five questions, from media to pipeline." (`#funnel-review`): the questions the review asks, as five tiles in a row
 * joined by a thin line, a station drawing in each. Below 1024px the tiles stack and the line runs between them.
 */
export function Economics() {
  return (
    <Band id="funnel-review">
      <BandHead
        title={
          <>
            Five questions,
            <br />
            <Accent>from media to pipeline.</Accent>
          </>
        }
      />
      <ol role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-5 lg:gap-8">
        {ECONOMICS.map((item, index) => {
          const Art = STATIONS[index];
          return (
            <li key={item.label} className="relative grid">
              <Card className="grid grid-cols-[6rem_minmax(0,1fr)] content-start items-start gap-6 p-6 lg:grid-cols-1 lg:justify-items-center lg:gap-8 lg:text-center">
                <span
                  aria-hidden="true"
                  className="grid size-24 place-items-center rounded-full border border-border bg-background"
                >
                  <Art className="size-14" />
                </span>
                <div className="grid gap-2 self-center lg:self-start">
                  <p className="flex items-baseline gap-2 lg:justify-center">
                    <span aria-hidden="true" className="font-serif text-display-sm text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-nav-link text-muted-foreground">{item.label}</span>
                  </p>
                  <h3 className="text-title-md">{item.question}</h3>
                </div>
              </Card>
              {index < ECONOMICS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[4.5rem] top-[7.5rem] h-[calc(100%-5rem)] w-px bg-foreground/25 lg:left-[calc(50%+3rem)] lg:top-[4.5rem] lg:h-px lg:w-[calc(100%-4rem)]"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </Band>
  );
}
