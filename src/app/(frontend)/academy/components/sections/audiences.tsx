import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { cardVariants } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { BusinessArt, StartingArt, WorkingArt } from '../academy-art';
import { Accent, Band, BandHead } from '@/app/components/band/band';
import { AUDIENCES } from '../../constants/hub';

const ART = [<StartingArt key="s" />, <WorkingArt key="w" />, <BusinessArt key="b" />] as const;

/** "Who it's for": three starting points on a cream band, each an outline tile (a drawing, the title and sentence) that links to its course. */
export function Audiences() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Different starting points.
            <br />
            <Accent>Same goal.</Accent>
          </>
        }
        lede={
          <p>
            Freshers, working marketers and business owners need different outcomes. WizGrowth
            Academy gives each group its own path instead of bundling everything into one generic
            course.
          </p>
        }
      />
      <ol role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        {AUDIENCES.map((audience, index) => (
          <li key={audience.href} className="grid">
            <a
              href={audience.href}
              className={cn(
                cardVariants({ variant: 'outline' }),
                'group grid content-between gap-8 p-6 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-8',
              )}
            >
              <div aria-hidden="true" className="grid h-24 place-items-center rounded-md bg-muted">
                {ART[index]}
              </div>
              <div className="grid gap-2">
                <h3 className="font-serif text-display-sm">{audience.title}</h3>
                <p className="text-body-md text-body">{audience.copy}</p>
              </div>
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-card"
              >
                <ArrowTopRightIcon />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </Band>
  );
}
