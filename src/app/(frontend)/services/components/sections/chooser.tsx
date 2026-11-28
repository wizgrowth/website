import { Accent, Band, BandHead } from '@/app/components/band/band';
import { buttonVariants } from '@/app/components/ui/button';
import { cn } from '@/lib/utils';
import { PROBLEMS } from '../../constants/hub';
import { Explorer } from '../kit';

const ITEMS = PROBLEMS.map((problem) => ({
  id: problem.key,
  name: problem.text,
  panel: (
    <>
      <div className="grid gap-2">
        <h3 className="text-balance font-serif text-display-sm">{problem.answer}</h3>
        <p className="max-w-[44ch] text-body-md text-on-dark-soft">{problem.note}</p>
      </div>
      <a href={problem.href} className={cn(buttonVariants(), 'justify-self-start')}>
        {problem.link}
      </a>
    </>
  ),
}));

/** "What is getting in the way?": start from the problem, not the channel. On a dark band: six problems, each naming the service that owns it. */
export function Chooser() {
  return (
    <Band id="choose" tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            What is <Accent>getting in the way?</Accent>
          </>
        }
        lede={
          <p>
            Most buyers do not wake up wanting a channel. They want a problem solved. Pick the
            sentence closest to what is happening now.
          </p>
        }
      />
      <Explorer items={ITEMS} label="What is getting in the way?" tone="dark" />
    </Band>
  );
}
