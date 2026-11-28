import { Accent, Band, BandHead } from '@/app/components/band/band';
import {
  BarChartIcon,
  BookmarkIcon,
  Link2Icon,
  MagnifyingGlassIcon,
  PersonIcon,
  type RadixIcon,
} from '@/app/components/icons/radix-icons';
import { Card } from '@/app/components/ui/card';
import { EVIDENCE_SOURCES } from '../../constants/content';

// One icon per source, chosen by what it is: a search, a practitioner, data, a named reference, a link.
const ICONS: readonly RadixIcon[] = [
  MagnifyingGlassIcon,
  PersonIcon,
  BarChartIcon,
  BookmarkIcon,
  Link2Icon,
];

/** "Evidence first. Draft second.": the five things gathered before a piece is written, on a dark band. */
export function Evidence() {
  return (
    <Band tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            Evidence first. <br />
            <Accent>Draft second.</Accent>
          </>
        }
      />
      <ul
        role="list"
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-5"
      >
        {EVIDENCE_SOURCES.map((source, index) => {
          const Icon = ICONS[index];
          return (
            <li key={source.label} className="grid">
              <Card variant="dark-elevated" className="grid content-start gap-8 p-6">
                <div className="flex items-center justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full bg-surface-dark text-on-dark"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-nav-link text-on-dark-soft">{source.tag}</span>
                </div>
                <h3 className="text-title-md">{source.label}</h3>
              </Card>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
