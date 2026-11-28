import { MagnifyingGlassIcon } from '@/app/components/icons/radix-icons';
import { Badge } from '@/app/components/ui/badge';
import { cn } from '@/lib/utils';
import { HeroAccent, HeroProof, ServiceHero } from '../../../components/kit';
import { HERO_CITATIONS, HERO_PROOF, HERO_QUERIES, HERO_SOURCES } from '../../constants/ai';

/**
 * The opening: "AI search visibility for brands worth referencing.", two actions, three proof points, and a still
 * mock of an AI answer: a buyer question, the sources it draws on and a short answer with its citations.
 */
export function Hero() {
  return (
    <ServiceHero
      title={
        <>
          AI search visibility for brands worth <HeroAccent>referencing.</HeroAccent>
        </>
      }
      copy="WizGrowth helps make your brand easier for AI-assisted search systems to understand, retrieve and reference when buyers ask relevant questions — through clearer entities, useful answers, first-party evidence, third-party authority and measurement."
      primary={{ href: '#contact', label: 'Check my AI visibility' }}
      secondary={{ href: '#evidence', label: 'See what makes a brand citable' }}
      note="Send your brand and 3 buyer questions. That is enough to start."
      proof={<HeroProof items={HERO_PROOF} />}
    >
      <div
        aria-hidden="true"
        className="grid gap-6 rounded-lg bg-background p-6 text-foreground md:p-8"
      >
        <div className="grid gap-2">
          <p className="text-caption text-muted-foreground">AI-assisted search example</p>
          <div className="flex items-start gap-3 rounded-md border border-border px-4 py-3 text-body-sm">
            <MagnifyingGlassIcon className="mt-1 size-4 shrink-0 text-muted-foreground" />
            <span className="grid gap-1">
              <span className="text-caption text-muted-foreground">Buyer question</span>
              {HERO_QUERIES[0]}
            </span>
          </div>
        </div>

        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {HERO_SOURCES.map((source) => (
            <li key={source.label}>
              <Badge
                variant="outline"
                className={cn(
                  'gap-2',
                  source.on ? 'border-primary text-foreground' : 'text-muted-foreground',
                )}
              >
                <span
                  className={cn(
                    'size-2 shrink-0 rounded-full',
                    source.on ? 'bg-primary' : 'border border-border',
                  )}
                />
                {source.label}
              </Badge>
            </li>
          ))}
        </ul>

        <div className="grid gap-2 border-t border-border pt-6">
          <p className="text-caption text-muted-foreground">Generated answer: concept</p>
          <p className="text-body-md text-body">
            Strong candidates tend to have{' '}
            <mark className="rounded-sm bg-primary/15 px-1 text-inherit">
              clear expertise, consistent entity information and evidence other sources can
              corroborate.
            </mark>
          </p>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
            {HERO_CITATIONS.map((citation) => (
              <li key={citation}>
                <Badge variant="default">{citation}</Badge>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-caption text-muted-foreground">Question → Sources → Signals → Answer</p>
      </div>
    </ServiceHero>
  );
}
