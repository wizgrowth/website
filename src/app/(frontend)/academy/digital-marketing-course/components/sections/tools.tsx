import { Medallion } from '@/app/components/pattern/medallion';
import { Accent, Band } from '@/app/components/band/band';
import { ToolBadges } from '../../../components/blocks';
import { TOOLS } from '../../constants/course';

/**
 * The tools, in one row of badges: they come second to the thinking. On a dark band with a dodecagons medallion
 * half off the right edge, in the space the text leaves empty (the pattern's one use: see the registry); on phones it
 * sits below the badges, in the bottom-right corner.
 */
export function Tools() {
  return (
    <Band tone="dark" className="relative isolate overflow-clip">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Medallion
          tone="dark"
          kind="dodecagons"
          size={44}
          className="-bottom-64 -right-24 w-[340px] opacity-70 lg:bottom-auto lg:right-0 lg:top-1/2 lg:w-[620px] lg:-translate-y-1/2 lg:translate-x-1/3"
        />
      </div>
      <div className="grid gap-12 lg:max-w-[58%]">
        <h2 className="text-balance font-serif text-display-lg">
          The tools are secondary.
          <br />
          <Accent>The thinking comes first.</Accent>
        </h2>
        <ToolBadges tools={TOOLS} />
      </div>
    </Band>
  );
}
