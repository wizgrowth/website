import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Badge } from '@/app/components/ui/badge';
import { Explorer } from '../../../components/kit';
import { CAPABILITIES } from '../../constants/seo';

const ITEMS = CAPABILITIES.map((capability) => ({
  id: capability.key,
  name: capability.name,
  panel: (
    <div className="grid gap-8">
      <div className="grid gap-2">
        <p className="text-caption text-on-dark-soft">{capability.kicker}</p>
        <h3 className="max-w-[22ch] text-balance font-serif text-display-sm">{capability.title}</h3>
        <p className="max-w-[40ch] text-body-md text-on-dark-soft">{capability.copy}</p>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {capability.tags.map((tag) => (
          <li key={tag}>
            <Badge
              variant="outline"
              className="border-surface-dark-elevated bg-surface-dark px-4 py-2 text-on-dark"
            >
              {tag}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  ),
}));

/** The site's health as three rings and a coral core: one flat drawing in the corner of the panel. */
function HealthArt() {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className="absolute bottom-6 right-6 size-24 opacity-90 md:bottom-12 md:right-12 md:size-32"
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="none"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/25"
      />
      <circle
        cx="60"
        cy="60"
        r="38"
        fill="none"
        strokeWidth="1.5"
        strokeDasharray="3 5"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/25"
      />
      <circle cx="60" cy="60" r="20" className="fill-primary" />
    </svg>
  );
}

/** "Five parts. One search system.": the five disciplines, one panel. */
export function Capabilities() {
  return (
    <Band id="capabilities">
      <BandHead
        title={
          <>
            Five parts.
            <br />
            <Accent>One search system.</Accent>
          </>
        }
        lede={
          <p>
            Move through the disciplines. Each one solves a different reason a good business can
            remain invisible in search.
          </p>
        }
      />
      <Explorer items={ITEMS} label="The five parts of SEO" backdrop={<HealthArt />} />
    </Band>
  );
}
