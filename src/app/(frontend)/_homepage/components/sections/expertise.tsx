import { GeometricPattern } from '@/app/components/pattern/geometric-pattern';
import { Medallion } from '@/app/components/pattern/medallion';
import { AnswerArtifact } from '../answer-artifact';
import { DisciplineTour, type Discipline } from '../discipline-tour';
import { FlowArtifact } from '../flow-artifact';
import { SearchDemo } from '../search-demo';

const DISCIPLINES: readonly Discipline[] = [
  {
    id: 'search',
    title: 'Search with purpose.',
    copy: 'Connect what people are looking for with what you do best. Technical SEO, useful content and a clearer path to your brand.',
    outcome: 'Be found for the right reasons.',
    linkLabel: 'Search Engine Optimisation',
    href: '/services/seo/',
  },
  {
    id: 'demand',
    title: 'Demand with direction.',
    copy: 'Bring the right message to the right audience. Campaigns, landing pages and experiments working towards the same goal.',
    outcome: 'Turn interest into a next step.',
    linkLabel: 'Demand Generation',
    href: '/services/demand-generation/',
  },
  {
    id: 'ai',
    title: 'AI visibility, built in.',
    copy: 'Make your expertise easier to understand and reference. Clear brand signals, answer-led content and visibility reviews.',
    outcome: 'Make your expertise visible.',
    linkLabel: 'AI Search Visibility',
    href: '/services/ai-search-visibility/',
  },
];

// The signature, as a single big circle with a pattern inside it (a medallion), in three positions: search
// sits half off the right edge, demand is cropped into the bottom-left corner, AI visibility is centred. A big one
// behind the illustration. The strip on each discipline's card is the same pattern as a full-coverage lattice,
// filling the strip.
const BACKDROPS = {
  search: (
    <Medallion
      tone="cream"
      kind="weave"
      size={56}
      className="right-0 top-1/2 w-[min(760px,150%)] -translate-y-1/2 translate-x-1/2"
    />
  ),
  demand: (
    <Medallion
      tone="cream"
      kind="rings"
      size={52}
      className="bottom-0 left-0 w-[min(780px,160%)] -translate-x-1/2 translate-y-1/2"
    />
  ),
  ai: (
    <Medallion
      tone="cream"
      kind="beads"
      size={44}
      className="left-1/2 top-1/2 w-[min(820px,170%)] -translate-x-1/2 -translate-y-1/2"
    />
  ),
};

const SWATCHES = {
  search: <GeometricPattern tone="cream" kind="weave" size={40} />,
  demand: <GeometricPattern tone="cream" kind="rings" size={36} />,
  ai: <GeometricPattern tone="cream" kind="beads" size={24} />,
};

/** The three disciplines: an illustration of each on a patterned panel, their words and service links in cards beneath. */
export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="container">
        <div className="grid max-w-3xl gap-4">
          <h2 id="expertise-title" className="font-serif text-display-lg">
            Different disciplines.
            <br />
            One direction.
          </h2>
          <p className="text-title-md text-body-strong">
            A joined-up approach to how people find you, trust you, and take the next step.
          </p>
        </div>
        <DisciplineTour
          disciplines={DISCIPLINES}
          panes={{ search: <SearchDemo />, demand: <FlowArtifact />, ai: <AnswerArtifact /> }}
          backdrops={BACKDROPS}
          swatches={SWATCHES}
        />
      </div>
    </section>
  );
}
