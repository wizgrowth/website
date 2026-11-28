import { Badge } from '@/app/components/ui/badge';
import { HeroAccent, HeroProof, ServiceHero } from '../../../components/kit';
import { HERO_PROOF, TYPED_QUESTIONS } from '../../constants/content';

const BAR = 'h-2 rounded-xs bg-foreground/10';

/**
 * The opening: "Publish what deserves to be found.", two actions, the three jobs good content does, and a draft page
 * (its first question as the heading, the other two in its margin). The picture is still: the caret is a mark, not a blink.
 */
export function Hero() {
  const [first, ...others] = TYPED_QUESTIONS;

  return (
    <ServiceHero
      title={
        <>
          Publish what deserves to be <HeroAccent>found.</HeroAccent>
        </>
      }
      copy="Good content does three jobs at once: it answers a real question, proves the answer, and gives the reader a useful next step. We build the research, editorial and refresh system behind that standard."
      primary={{ href: '#contact', label: 'Find my highest-value content gap' }}
      secondary={{ href: '#editorial-desk', label: 'See the editorial system' }}
      note="Website + audience + offer is enough. We’ll focus the first conversation on one content opportunity."
      proof={<HeroProof items={HERO_PROOF} />}
    >
      <div
        aria-hidden="true"
        className="grid gap-6 rounded-lg bg-background p-6 text-foreground md:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-caption text-muted-foreground">Editorial draft</p>
          <Badge variant="outline">Question 1</Badge>
        </div>

        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_11rem]">
          <div className="grid content-start gap-6">
            <p className="text-balance font-serif text-display-sm">
              {first}
              <span className="ml-1 inline-block h-6 w-0.5 bg-foreground align-[-4px]" />
            </p>
            <div className="grid gap-3">
              <div className={`${BAR} w-full`} />
              <div className="h-2 w-11/12 rounded-xs bg-primary/25" />
              <div className={`${BAR} w-3/4`} />
              <div className={`${BAR} w-5/6`} />
              <div className={`${BAR} w-2/3`} />
            </div>
          </div>

          <div className="grid content-start gap-4">
            {others.map((question, index) => (
              <div key={question} className="grid gap-2 rounded-md bg-muted p-4">
                <p className="text-caption text-muted-foreground">Question {index + 2}</p>
                <p className="text-body-sm text-body">{question}</p>
              </div>
            ))}
          </div>
        </div>

        <ul className="m-0 flex list-none flex-wrap gap-2 border-t border-border p-0 pt-6">
          {['Source', 'Proof', 'Context'].map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </ServiceHero>
  );
}
