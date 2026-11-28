import { Card } from '@/app/components/ui/card';
import { CHAPTERS } from '../../constants/work';
import { EngineArt, ExperimentsArt } from '../work-art';

const ART = [<ExperimentsArt key="experiments" />, <EngineArt key="engine" />] as const;

/**
 * Where the method was built: on the canvas, an editorial header (the headline left, the lead-in sentence right),
 * then the two chapters as outline tiles (a drawing, then the title and sentence 8 apart; centred, as the other
 * small tiles). The chapters stay an ordered list.
 */
export function Chapters() {
  return (
    <section aria-labelledby="chapters-title" className="py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
          <h2
            id="chapters-title"
            className="max-w-[20ch] text-balance font-serif text-display-lg lg:col-span-7"
          >
            Where the method was built
          </h2>
          <p className="max-w-[52ch] text-pretty text-title-md text-body-strong lg:col-span-5 lg:col-start-8">
            Before WizGrowth, our founder built and ran growth in-house — the two chapters that
            shaped how we work:
          </p>
        </div>

        <ol role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {CHAPTERS.map((chapter, index) => (
            <li key={chapter.title} className="grid">
              <Card
                variant="outline"
                className="grid content-start justify-items-center gap-8 p-6 text-center md:p-8"
              >
                <div aria-hidden="true" className="grid h-24 place-items-center">
                  {ART[index]}
                </div>
                <div className="grid justify-items-center gap-2">
                  <p className="text-title-md">{chapter.title}</p>
                  <p className="max-w-[44ch] text-body-md text-body">{chapter.copy}</p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
