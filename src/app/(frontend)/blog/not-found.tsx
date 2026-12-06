import Link from 'next/link';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';

// Same form as the site-wide not-found.tsx: its own title and one robots signal. The page's robots
// replaces the layout's whole object, so the layout's "index, follow" (and its googlebot copy) is
// gone; Next's own `noindex` for a 404 is still emitted beside this, and the two agree.
export const metadata = {
  title: { absolute: 'Article not found — WizGrowth' },
  description:
    'The article you asked for is not here. Browse the WizGrowth blog to find what is live.',
  robots: { index: false, follow: false },
};

/** An article that does not exist: a short, centred page with the way back to the index. */
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="py-16 md:py-24">
      <div className="container grid justify-items-center gap-8 text-center">
        <h1 id="not-found-title" className="text-balance font-serif text-display-xl">
          That article has <span className="text-primary">moved on.</span>
        </h1>
        <p className="max-w-[52ch] text-pretty text-title-md text-body-strong">
          It may have been renamed or retired. The blog index has everything that is live, and the
          search there is the quickest way to find what you were after.
        </p>
        <h2 className="sr-only">Where to go next</h2>
        <Link href="/blog/" className={buttonVariants()}>
          Browse the blog <ArrowTopRightIcon aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
