import { Accent, Band, BandHead } from '@/app/components/band/band';
import {
  BarChartIcon,
  EyeOpenIcon,
  LayersIcon,
  Share1Icon,
  type RadixIcon,
} from '@/app/components/icons/radix-icons';
import { Card } from '@/app/components/ui/card';
import { PRINCIPLES } from '../../constants/consult';

// By what each principle is about: seeing the misses, the numbers, taking the plan elsewhere, one team.
const ICONS: readonly RadixIcon[] = [EyeOpenIcon, BarChartIcon, Share1Icon, LayersIcon];

/** "Advice should survive scrutiny.": four principles as a two-by-two of elevated tiles on a dark band. */
export function Why() {
  return (
    <Band tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            Advice should <Accent>survive scrutiny.</Accent>
          </>
        }
      />
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
        {PRINCIPLES.map((principle, index) => {
          const Icon = ICONS[index];
          return (
            <li key={principle.title} className="grid">
              <Card variant="dark-elevated" className="grid content-start gap-8 p-6 md:p-8">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full bg-surface-dark text-on-dark"
                >
                  <Icon className="size-5" />
                </span>
                <div className="grid gap-2">
                  <h3 className="text-title-md">{principle.title}</h3>
                  <p className="text-body-md text-on-dark-soft">{principle.copy}</p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
