import { Accent, Band, BandHead } from '@/app/components/band/band';
import { ArrowRightIcon } from '@/app/components/icons/radix-icons';
import { Medallion } from '@/app/components/pattern/medallion';
import { Badge, badgeVariants } from '@/app/components/ui/badge';
import { buttonVariants } from '@/app/components/ui/button';
import { cn } from '@/lib/utils';
import { SERVICE_INDEX, SERVICE_STAGES } from '../../constants/hub';
import { Explorer } from '../kit';

const ITEMS = SERVICE_STAGES.map((stage) => ({
  id: stage.key,
  name: stage.name,
  panel: (
    <>
      <div className="grid gap-2">
        <p className="text-caption text-on-dark-soft">{stage.kicker}</p>
        <h3 className="max-w-[20ch] text-balance font-serif text-display-sm">{stage.title}</h3>
        <p className="max-w-[44ch] text-body-md text-on-dark-soft">{stage.copy}</p>
      </div>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {stage.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            {index > 0 ? (
              <ArrowRightIcon aria-hidden="true" className="size-4 text-on-dark-soft" />
            ) : null}
            <Badge
              variant="outline"
              className="border-surface-dark-elevated bg-surface-dark px-4 py-2 text-on-dark"
            >
              {step}
            </Badge>
          </li>
        ))}
      </ol>
      <a
        href={stage.href}
        className={cn(buttonVariants({ variant: 'dark' }), 'justify-self-start')}
      >
        {stage.link}
      </a>
    </>
  ),
}));

/** "Choose the lever": the six services as a list with a panel, then an index of every service page. */
export function Services() {
  return (
    <Band id="services">
      <BandHead
        title={
          <>
            Choose the lever.
            <br />
            <Accent>Keep the direction.</Accent>
          </>
        }
        lede={
          <p>
            Hover or tap a service to see the job it owns. Start with one when that is all you need.
            Connect several when the bottleneck crosses channels.
          </p>
        }
      />
      <Explorer
        items={ITEMS}
        label="WizGrowth services"
        backdrop={
          <Medallion
            tone="dark"
            kind="quilt"
            size={8}
            className="-bottom-32 -right-24 w-[320px] opacity-60 lg:-bottom-40 lg:-right-32 lg:w-[380px]"
          />
        }
      />
      <nav aria-label="All service pages" className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-nav-link text-muted-foreground">All pages</span>
        {SERVICE_INDEX.map((service) => (
          <a
            key={service.href}
            href={service.href}
            className={cn(
              badgeVariants({ variant: 'outline' }),
              'px-4 py-2 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            )}
          >
            {service.label}
          </a>
        ))}
      </nav>
    </Band>
  );
}
