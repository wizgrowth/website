import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { LOOP_WORDS } from '../../constants/social';
import { LoopWheel } from '../loop-art';

/** "Publish. Listen. Reply. Learn.": the community loop on a dark band, a flat wheel beside its four steps as real text. */
export function Loop() {
  return (
    <Band id="conversation-loop" tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            Publish. Listen. <br />
            <Accent>Reply. Learn.</Accent>
          </>
        }
        lede={
          <p>
            Community management is not an afterthought. Replies, objections and questions tell us
            what the audience understands, what it ignores and what content should exist next.
          </p>
        }
      />
      <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:items-stretch lg:gap-12">
        <div className="grid place-items-center lg:py-4">
          <LoopWheel />
        </div>
        <ol role="list" className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 sm:grid-rows-2">
          {LOOP_WORDS.map((word, index) => (
            <li key={word} className="grid">
              <Card
                variant="dark-elevated"
                className="grid h-full content-between gap-8 p-6 md:p-8"
              >
                <span aria-hidden="true" className="text-nav-link text-on-dark-soft">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-display-sm">{word}</h3>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </Band>
  );
}
