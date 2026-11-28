import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { WEEK_DAYS, WEEK_LABEL } from '../../constants/social';
import { WEEK_ART } from '../week-art';

// Five tiles: two across on tablets (the last one wide), three over two from 1024px, five in a row from 1280px.
const SPANS = [
  'lg:col-span-2 xl:col-span-1',
  'lg:col-span-2 xl:col-span-1',
  'lg:col-span-2 xl:col-span-1',
  'lg:col-span-3 xl:col-span-1',
  'sm:col-span-2 lg:col-span-3 xl:col-span-1',
] as const;

/** "One week. Every post gets a job.": one tile for each day, Monday to Friday, on the canvas. */
export function Rhythm() {
  return (
    <Band id="content-rhythm">
      <BandHead
        title={
          <>
            {WEEK_LABEL.label}. <br />
            <Accent>{WEEK_LABEL.title}</Accent>
          </>
        }
      />
      <ol
        role="list"
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5"
      >
        {WEEK_DAYS.map((day, index) => {
          const Art = WEEK_ART[index];
          return (
            <li key={day.day} className={cn('grid', SPANS[index])}>
              <Card className="grid content-start gap-8 p-6 md:p-8">
                <div className="grid gap-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span aria-hidden="true" className="font-serif text-display-sm text-primary">
                      {day.day}
                    </span>
                    <span className="text-nav-link text-muted-foreground">{day.name}</span>
                  </div>
                  <Art />
                </div>
                <div className="grid gap-2">
                  <h3 className="text-title-md">{day.title}</h3>
                  <p className="text-body-md text-body">{day.copy}</p>
                </div>
              </Card>
            </li>
          );
        })}
      </ol>
    </Band>
  );
}
