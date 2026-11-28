import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { EVIDENCE_SIGNALS } from '../../constants/ai';
import { SIGNAL_ART } from '../signal-art';

/**
 * "Five signals. One clearer brand." (`#evidence`): the five signals as cream tiles on the canvas, three over two
 * wider ones, each with a wordless drawing of its idea in a canvas box above its title and sentence.
 */
export function Evidence() {
  return (
    <Band id="evidence">
      <BandHead
        title={
          <>
            Five signals.
            <br />
            <Accent>One clearer brand.</Accent>
          </>
        }
        lede={
          <p>
            Each layer reduces ambiguity. Together they make it easier for search and AI systems to
            understand what your brand is, what it knows, and when it is relevant.
          </p>
        }
      />
      <ul
        role="list"
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-6"
      >
        {EVIDENCE_SIGNALS.map((signal, index) => {
          const Art = SIGNAL_ART[index];
          return (
            <li
              key={signal.title}
              className={cn(
                'grid',
                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
                index === 4 && 'md:col-span-2',
              )}
            >
              <Card className="grid content-start gap-8 p-6 md:p-8">
                <div
                  aria-hidden="true"
                  className="grid place-items-center rounded-lg bg-background p-6"
                >
                  <Art />
                </div>
                <div className="grid gap-2">
                  <h3 className="text-title-md">{signal.title}</h3>
                  <p className="text-body-md text-body">{signal.copy}</p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
