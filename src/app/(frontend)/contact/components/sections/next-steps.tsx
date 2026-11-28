import { Card } from '@/app/components/ui/card';
import { CALL_STEPS } from '../../constants/contact';
import { NumbersArt, ReadArt, ScopeArt } from '../contact-art';

const ART = [
  <NumbersArt key="numbers" />,
  <ReadArt key="read" />,
  <ScopeArt key="scope" />,
] as const;

/**
 * What happens on the growth call: the headline on the canvas, then one wide dark card at container width with the
 * three steps as columns (a wordless drawing on a darker panel with its number, then the step's title and
 * sentence: 8 apart, 32 below the drawing), and where we are under it. The steps stay an ordered list.
 */
export function NextSteps() {
  return (
    <section aria-labelledby="steps-title" className="py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-12">
        <h2 id="steps-title" className="max-w-[20ch] text-balance font-serif text-display-lg">
          What happens on the growth call
        </h2>

        <Card variant="dark" className="rounded-xl p-6 md:p-8 lg:p-12">
          <ol
            role="list"
            className="m-0 grid list-none grid-cols-1 gap-8 p-0 lg:grid-cols-3 lg:gap-12"
          >
            {CALL_STEPS.map((step, index) => (
              <li key={step.title} className="grid content-start gap-8">
                <div
                  aria-hidden="true"
                  className="relative grid h-40 place-items-center rounded-lg bg-surface-dark-elevated"
                >
                  {ART[index]}
                  <span className="absolute left-4 top-4 grid size-8 place-items-center rounded-full bg-surface-dark text-nav-link tabular-nums text-on-dark-soft">
                    {index + 1}
                  </span>
                </div>
                <div className="grid gap-2">
                  <p className="text-title-md">{step.title}</p>
                  <p className="text-body-md text-on-dark-soft">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <p className="max-w-[72ch] text-pretty text-title-md text-body-strong">
          Based in Kochi, Kerala — working with brands across India and internationally.
        </p>
      </div>
    </section>
  );
}
