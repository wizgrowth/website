import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { PLATFORM_CHOICES } from '../../constants/web';
import { CmsArt, StaticArt } from '../web-art';

const ART = { static: StaticArt, cms: CmsArt } as const;

/** "Platform decision": static-first or CMS, and when each is the right call, as two large cards with a drawing each. */
export function Decision() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Platform <Accent>decision.</Accent>
          </>
        }
      />
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
        {PLATFORM_CHOICES.map((choice) => {
          const Art = ART[choice.key];
          return (
            <li key={choice.key} className="grid">
              <Card
                variant="outline"
                className="grid grid-rows-[auto_1fr] overflow-clip rounded-xl"
              >
                <div
                  aria-hidden="true"
                  className="grid h-48 place-items-center border-b border-border bg-card"
                >
                  <Art />
                </div>
                <div className="grid content-start gap-8 p-6 md:p-8">
                  <p className="text-nav-link text-muted-foreground">{choice.label}</p>
                  <div className="grid gap-2">
                    <h3 className="font-serif text-display-sm">{choice.title}</h3>
                    <p className="max-w-[44ch] text-body-md text-body">{choice.copy}</p>
                  </div>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
