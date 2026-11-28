import Image from 'next/image';

/**
 * The founder, on a dark band: her portrait and, in the text recipe's three groups (the small label, the name
 * with her story, the link), who she is and where to see the method at work. The name is the section's `h2`.
 */
export function Founder() {
  return (
    <section
      aria-labelledby="founder-title"
      className="bg-surface-dark py-16 text-on-dark md:py-24"
    >
      <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-x-8">
        <figure className="m-0 w-full max-w-[28rem] overflow-clip rounded-xl border border-surface-dark-elevated lg:col-span-5 lg:max-w-none">
          <Image
            src="/vismaya.jpg"
            alt="Vismaya Babu, founder of WizGrowth"
            width={640}
            height={960}
            sizes="(max-width: 1024px) 448px, 33vw"
            className="aspect-[4/5] h-auto w-full object-cover object-top"
          />
        </figure>

        <div className="grid justify-items-start gap-8 lg:col-span-6 lg:col-start-7">
          <p className="text-nav-link text-on-dark-soft">Founder</p>
          <div className="grid gap-4">
            <h2 id="founder-title" className="font-serif text-display-lg">
              Vismaya Babu
            </h2>
            <p className="max-w-[52ch] text-body-md text-on-dark-soft">
              A growth marketer who built inbound engines in-house — at a global SaaS company and a
              B2B technology services firm — before founding WizGrowth to run the same method for
              clients and teach it in the academy. She writes about the parts of the marketing
              career nobody warns you about, starting with the salaries.
            </p>
          </div>
          <a
            href="/work/"
            className="rounded-xs text-nav-link text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            See the work behind the method
          </a>
        </div>
      </div>
    </section>
  );
}
