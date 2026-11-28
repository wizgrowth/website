import { MagnifyingGlassIcon } from '@/app/components/icons/radix-icons';
import { HeroAccent, HeroProof, ServiceHero } from '../../../components/kit';
import { HERO_PROOF, SEARCH_QUERIES } from '../../constants/seo';

/** The opening: "SEO for searches that buy.", two actions, three proof points, and a mock search result. */
export function Hero() {
  return (
    <ServiceHero
      title={
        <>
          SEO for searches that <HeroAccent>buy.</HeroAccent>
        </>
      }
      copy="Not vanity keywords — qualified discovery. WizGrowth connects technical SEO, search intent, useful content, local visibility and authority so the right people can find you when they are ready to choose."
      primary={{ href: '#contact', label: 'Show me what to fix first' }}
      secondary={{ href: '#capabilities', label: 'See the SEO system' }}
      note="Website + target market is enough to start. No long brief."
      proof={<HeroProof items={HERO_PROOF} />}
    >
      <div
        aria-hidden="true"
        className="grid gap-6 rounded-lg bg-background p-6 text-foreground md:p-8"
      >
        <div className="flex items-center gap-3 rounded-md border border-border px-4 py-3 text-body-sm">
          <MagnifyingGlassIcon className="size-4 shrink-0 text-muted-foreground" />
          {SEARCH_QUERIES[0]}
        </div>
        <div className="grid gap-2 border-b border-border pb-6">
          <p className="text-caption text-muted-foreground">Result: high intent</p>
          <p className="text-caption text-muted-foreground">wizgrowth.com / services / seo</p>
          <p className="font-serif text-display-sm">SEO built around the searches that matter.</p>
          <p className="text-body-sm text-body">
            Technical foundations, answer-led content and authority tied back to qualified
            enquiries.
          </p>
        </div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-md bg-muted p-4">
          <span className="mt-1.5 size-2 rounded-full bg-primary" />
          <div className="grid gap-1">
            <p className="text-nav-link">Why this page earns the click</p>
            <p className="text-body-sm text-body">
              It answers the buyer’s question clearly, proves relevance and gives the next step.
            </p>
          </div>
        </div>
        <p className="text-caption text-muted-foreground">Query → Answer → Trust → Enquiry</p>
      </div>
    </ServiceHero>
  );
}
