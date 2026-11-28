import { Card } from '@/app/components/ui/card';
import { CASE_STUDY_PARTS, REVIEW_NOTE } from '../../constants/work';
import { BaselineArt, TriedArt, VerifiedArt } from '../work-art';

const ART = [
  <BaselineArt key="baseline" />,
  <TriedArt key="tried" />,
  <VerifiedArt key="verified" />,
] as const;

/**
 * What a WizGrowth case study will contain, on a dark band: the headline, the three parts as tiles with a
 * wordless drawing each (the approach section's recipe: elevated dark tiles, flat drawings in cream with one
 * coral accent), then the review note on a wide elevated card: the small line, and the sentence large in serif.
 * The parts stay an ordered list.
 */
export function CaseStudy() {
  return (
    <section
      aria-labelledby="case-study-title"
      className="bg-surface-dark py-16 text-on-dark md:py-24"
    >
      <div className="container grid grid-cols-1 gap-12">
        <h2 id="case-study-title" className="max-w-[24ch] text-balance font-serif text-display-lg">
          What a WizGrowth case study includes
        </h2>

        <div className="grid grid-cols-1 gap-4">
          <ol role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
            {CASE_STUDY_PARTS.map((part, index) => (
              <li key={part.title} className="grid">
                <Card
                  variant="dark-elevated"
                  className="grid content-start justify-items-center gap-8 p-6 text-center md:p-8"
                >
                  <div aria-hidden="true" className="grid h-24 place-items-center">
                    {ART[index]}
                  </div>
                  <div className="grid justify-items-center gap-2">
                    <p className="text-title-md">{part.title}</p>
                    <p className="text-body-md text-on-dark-soft">{part.copy}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>

          <Card variant="dark-elevated" className="grid gap-8 rounded-xl p-8 md:p-12">
            <p className="text-nav-link text-on-dark-soft">{REVIEW_NOTE.label}</p>
            <p className="max-w-[44ch] font-serif text-display-sm">{REVIEW_NOTE.copy}</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
