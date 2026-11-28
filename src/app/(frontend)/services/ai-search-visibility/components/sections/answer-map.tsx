import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Explorer } from '../../../components/kit';
import { BUYER_QUESTIONS } from '../../constants/ai';
import { SourcePanel } from '../source-panel';

const ITEMS = BUYER_QUESTIONS.map((question) => ({
  id: question.label,
  name: question.label,
  panel: <SourcePanel question={question} />,
}));

/**
 * "From a buyer question to a brand mention.": four buyer questions on a dark band. Pick one to see the sources that
 * tend to support its answer; every question's panel is in the HTML, the first one shows.
 */
export function AnswerMap() {
  return (
    <Band tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            From a buyer question
            <br />
            <Accent>to a brand mention.</Accent>
          </>
        }
        lede={
          <p>
            Different AI systems work differently. This is the practical model we use to organise
            the work: make the right evidence easier to retrieve, connect and trust.
          </p>
        }
      />
      <div className="grid gap-4">
        <Explorer items={ITEMS} label="Buyer questions" tone="dark" />
        <p className="text-caption text-on-dark-soft">
          Signals are not a guarantee. They are the public evidence and context we can improve.
        </p>
      </div>
    </Band>
  );
}
