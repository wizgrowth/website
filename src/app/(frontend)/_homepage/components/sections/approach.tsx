import { ApproachScroller, type ApproachStep } from '../approach-scroller';
import { BuildArt, ListenArt, MoveArt } from '../approach-art';

const STEPS: readonly ApproachStep[] = [
  {
    id: 'listen',
    title: 'Listen first.',
    copy: 'Your business, your audience, your sticking points. We find what matters before deciding what to make.',
    note: 'Find the focus. From context to clarity.',
    card: { name: 'Find the focus', from: 'Context', to: 'Clarity' },
  },
  {
    id: 'build',
    title: 'Build together.',
    copy: 'Give every channel a job. Bring the strategy to life through content, campaigns and useful experiences.',
    note: 'Make it real. From strategy to action.',
    card: { name: 'Make it real', from: 'Strategy', to: 'Action' },
  },
  {
    id: 'move',
    title: 'Move forward.',
    copy: 'Look at what happened. Share what we learned. Put the next round of effort where it can matter most.',
    note: 'Keep getting better. From learning to momentum.',
    card: { name: 'Keep getting better', from: 'Learning', to: 'Momentum' },
  },
];

const ART = { listen: <ListenArt />, build: <BuildArt />, move: <MoveArt /> };

/**
 * How the work goes, on the dark band: an editorial header (headline left, intro right), then three
 * steps that scroll beside a sticky panel drawing each one. Illustrations, no photographs, no patterns.
 */
export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="scroll-mt-24 bg-surface-dark py-16 text-on-dark md:py-24"
    >
      <div className="container grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-x-8 lg:pb-16">
        <h2 id="approach-title" className="font-serif text-display-lg lg:col-span-7">
          A little less guesswork.
          <br />A lot more direction.
        </h2>
        <p className="max-w-[44ch] text-title-md text-on-dark-soft lg:col-span-4 lg:col-start-9">
          No one-size-fits-all playbook. Just a shared goal, a considered plan, and the willingness
          to keep making it better.
        </p>
      </div>
      <ApproachScroller steps={STEPS} art={ART} />
    </section>
  );
}
