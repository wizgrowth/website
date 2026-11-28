import { Card } from '@/app/components/ui/card';
import { ClarityArt, MovingArt, OrbitArt, TogetherArt } from '../value-art';

const VALUES = [
  { label: 'Clarity first', art: <ClarityArt /> },
  { label: 'Built together', art: <TogetherArt /> },
  { label: 'Always moving', art: <MovingArt /> },
] as const;

// A fine dot grid behind each value's illustration.
const DOTS = {
  backgroundImage: 'radial-gradient(hsl(var(--foreground) / 0.12) 1px, transparent 1px)',
  backgroundSize: '16px 16px',
} as const;

/**
 * "Not just attention.": on a cream band, the argument as an editorial header (headline left,
 * paragraph right), the three values as tiles with a small pattern illustration each, and the closing
 * line as a dark call-out with an orbit pattern.
 */
export function Statement() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 bg-muted py-16 md:py-24"
    >
      <div className="container grid grid-cols-1 gap-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="about-title" className="text-balance font-serif text-display-lg lg:col-span-7">
            Not just attention.
            <br />A reason to choose&nbsp;you.
          </h2>
          <p className="max-w-[44ch] text-title-md text-body-strong lg:col-span-4 lg:col-start-9">
            WizGrowth connects clear thinking with hands-on marketing. We help you show up in the
            right places, say something that matters, and turn interest into a meaningful next step.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
            {VALUES.map((value) => (
              <li key={value.label} className="grid">
                <Card variant="outline" className="grid gap-6 p-4 md:p-6">
                  <div
                    style={DOTS}
                    className="grid min-h-36 place-items-center rounded-md bg-muted"
                  >
                    {value.art}
                  </div>
                  <p className="text-title-md">{value.label}</p>
                </Card>
              </li>
            ))}
          </ul>

          <Card
            variant="dark"
            className="relative isolate grid min-h-[320px] content-start overflow-clip rounded-xl p-8 md:p-16 lg:min-h-[340px] lg:grid-cols-[7fr_5fr] lg:content-center lg:items-center"
          >
            <p className="relative z-10 font-serif text-display-md">
              <span className="text-on-dark-soft">Being seen is a start.</span>
              <br />
              Being the brand people come back to?
              <br />
              <span className="text-primary">That’s where we’re going.</span>
            </p>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -right-24 -z-10 size-[320px] lg:bottom-auto lg:right-[-4rem] lg:top-1/2 lg:size-[520px] lg:-translate-y-1/2"
            >
              <OrbitArt />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
