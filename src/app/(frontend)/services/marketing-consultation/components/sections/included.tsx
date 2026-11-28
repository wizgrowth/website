import { Accent, Band, BandHead } from '@/app/components/band/band';
import {
  CounterClockwiseClockIcon,
  DashboardIcon,
  MagnifyingGlassIcon,
  PieChartIcon,
  ReaderIcon,
  RulerSquareIcon,
  TargetIcon,
  type RadixIcon,
} from '@/app/components/icons/radix-icons';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { INCLUDED } from '../../constants/consult';

// One icon for each thing the consultation covers, by what it is about (the tag names it).
const ICONS: Record<(typeof INCLUDED)[number]['tag'], RadixIcon> = {
  Measure: RulerSquareIcon,
  Spend: PieChartIcon,
  Convert: TargetIcon,
  Find: MagnifyingGlassIcon,
  Decide: ReaderIcon,
  Track: DashboardIcon,
  Review: CounterClockwiseClockIcon,
};

/**
 * "The full picture before the recommendation.": the seven things the consultation covers, as one list card on a
 * cream band: an icon, the tag as meta and the item. The seventh (the monthly advisory, on retainer) is the one
 * that is not part of the first consultation, so it takes the whole last row.
 */
export function Included() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            The full picture <br />
            <Accent>before the recommendation.</Accent>
          </>
        }
        lede={
          <p>
            The consultation does not assume you need every channel. The point is to identify what
            deserves attention and what does not.
          </p>
        }
      />
      <Card variant="outline" className="rounded-xl p-6 md:p-12">
        <ul
          role="list"
          className="m-0 grid list-none grid-cols-1 gap-x-12 gap-y-8 p-0 md:grid-cols-2"
        >
          {INCLUDED.map((item, index) => {
            const Icon = ICONS[item.tag];
            return (
              <li
                key={item.tag}
                className={cn(
                  'grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4',
                  index === INCLUDED.length - 1 && 'border-t border-border pt-8 md:col-span-2',
                )}
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full bg-secondary text-foreground"
                >
                  <Icon className="size-5" />
                </span>
                <div className="grid gap-2">
                  <p className="text-caption text-muted-foreground">{item.tag}</p>
                  <p className="text-title-sm text-foreground">{item.title}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </Band>
  );
}
