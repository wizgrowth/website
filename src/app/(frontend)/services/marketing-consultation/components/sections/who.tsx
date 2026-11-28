import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Badge } from '@/app/components/ui/badge';
import { cn } from '@/lib/utils';
import { Callout } from '../../../components/kit';
import { SECTORS } from '../../constants/consult';

/** "For businesses already spending — but still guessing.": who it suits, the sectors as a row of badges, and who else it is for as a call-out, on a cream band. */
export function Who() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            For businesses already spending — <br />
            <Accent>but still guessing.</Accent>
          </>
        }
        lede={
          <p>
            Consultation suits Indian businesses that already spend on marketing but aren’t sure
            it’s working. We work with D2C and e-commerce brands, SaaS and tech startups, clinics
            and hospitals, schools and training institutes, real estate developers, hotels, and
            exporters selling beyond India.
          </p>
        }
      />
      <ul aria-label="Sectors we work with" className="m-0 flex list-none flex-wrap gap-2 p-0">
        {SECTORS.map((sector) => (
          <li key={sector.label}>
            <Badge
              variant="outline"
              className={cn('bg-background px-4 py-2', sector.muted && 'text-muted-foreground')}
            >
              {sector.label}
            </Badge>
          </li>
        ))}
      </ul>
      <Callout size="sm">
        It’s also for founders who are about to hire an agency or a marketing lead and want an
        independent view first,{' '}
        <span className="text-primary">
          and for businesses whose agency reports look good while revenue doesn’t move.
        </span>
      </Callout>
    </Band>
  );
}
