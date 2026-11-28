import { Card } from '@/app/components/ui/card';
import { VALUES } from '../../constants/about';
import { ConfidentArt, HonestArt, MotionArt, WarmArt } from '../about-art';

const ART = {
  Honest: <HonestArt />,
  Warm: <WarmArt />,
  Confident: <ConfidentArt />,
  'In motion': <MotionArt />,
} as const;

/**
 * How we work: the four values as tiles on the canvas (a drawing, the word, its sentence; centred, as on the
 * academy's step tiles), then the note that closes them on a cream card. Each tile is set with the text recipe:
 * the word and its sentence are one group, 8 apart, and 32 below the drawing.
 */
export function Values() {
  return (
    <section aria-labelledby="values-title" className="py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-12">
        <h2 id="values-title" className="font-serif text-display-lg">
          How we work
        </h2>

        <div className="grid grid-cols-1 gap-4">
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {VALUES.map((value) => (
              <li key={value.word} className="grid">
                <Card
                  variant="outline"
                  className="grid content-start justify-items-center gap-8 p-6 text-center md:p-8"
                >
                  <div aria-hidden="true" className="grid h-24 place-items-center">
                    {ART[value.word]}
                  </div>
                  <div className="grid justify-items-center gap-2">
                    <p className="text-title-md">{value.word}</p>
                    <p className="max-w-[44ch] text-body-md text-body first-letter:uppercase">
                      {value.copy}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>

          <Card className="rounded-xl p-8 text-center md:p-12">
            <p className="mx-auto max-w-[40ch] text-balance font-serif text-display-sm">
              <span className="text-muted-foreground">
                Those four words are enforced in writing: “next-level results” is banned vocabulary
                here.
              </span>{' '}
              <span>“₹22K median, from 1,200+ listings” is the brand.</span>
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
