import { Badge } from '@/app/components/ui/badge';

const STEPS = ['Campaigns', 'Landing pages', 'Experiments'] as const;

/** "Demand with direction": campaigns, landing pages and experiments working towards one goal. */
export function FlowArtifact() {
  return (
    <div className="grid gap-6">
      <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">
        {STEPS.map((step, index) => (
          <li
            key={step}
            style={{ animationDelay: `${index * 80}ms` }}
            className="grid animate-rise gap-4 rounded-md border border-border px-4 py-6 text-title-sm motion-reduce:animate-none"
          >
            <span aria-hidden="true" className="size-2.5 rounded-full bg-foreground" />
            {step}
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="h-10 px-[16.6%] max-sm:hidden">
        <i className="block h-full origin-top animate-grow rounded-b-lg border border-t-0 border-input [animation-delay:250ms] motion-reduce:animate-none" />
      </div>
      <Badge className="justify-self-center px-6 py-3 text-title-sm">
        Working towards the same goal
      </Badge>
      <p className="text-center font-serif text-display-sm">Turn interest into a next step.</p>
    </div>
  );
}
