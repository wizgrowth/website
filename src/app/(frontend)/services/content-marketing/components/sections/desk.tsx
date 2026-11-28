import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { DESK_STEPS } from '../../constants/content';
import { DeskArt } from '../content-art';

/**
 * The editorial desk (`#editorial-desk`): six tabs, Question to Refresh, above one wide cream paper that prints the
 * picked step (kicker, title, sentence and a wordless drawing). Tabs keep their own state; every paper is in the HTML,
 * stacked in one grid cell so the card never changes height. The picked tab has the coral border.
 */
export function Desk() {
  return (
    <Band id="editorial-desk">
      <BandHead
        title={
          <>
            The editorial desk, <br />
            <Accent>from question to refresh.</Accent>
          </>
        }
      />
      <Tabs defaultValue={DESK_STEPS[0].key} className="grid gap-4">
        <TabsList
          aria-label="The six steps of the editorial desk"
          className="grid h-auto w-full grid-cols-2 gap-2 text-foreground md:grid-cols-3 lg:grid-cols-6"
        >
          {DESK_STEPS.map((step, index) => (
            <TabsTrigger
              key={step.key}
              value={step.key}
              className="grid min-h-14 w-full grid-cols-[1.5rem_1fr] items-center justify-start gap-2 whitespace-normal rounded-lg border border-border bg-background px-4 py-3 text-left text-title-sm text-foreground transition-colors hover:border-primary/60 data-[state=active]:border-primary data-[state=active]:bg-background"
            >
              <span aria-hidden="true" className="text-caption text-muted-foreground">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{step.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <Card className="grid overflow-clip rounded-xl p-6 md:p-12">
          {DESK_STEPS.map((step, index) => (
            <TabsContent
              key={step.key}
              value={step.key}
              forceMount
              className="col-start-1 row-start-1 mt-0 grid content-center gap-8 motion-safe:data-[state=active]:animate-fade data-[state=inactive]:pointer-events-none data-[state=inactive]:invisible motion-reduce:animate-none lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-12"
            >
              <div className="grid content-center gap-8">
                <p
                  id={index === 0 ? 'paper-kicker' : undefined}
                  className="text-caption text-muted-foreground"
                >
                  {step.kicker}
                </p>
                <div className="grid gap-3">
                  <h3
                    id={index === 0 ? 'paper-title' : undefined}
                    className="max-w-[22ch] text-balance font-serif text-display-md"
                  >
                    {step.title}
                  </h3>
                  <p
                    id={index === 0 ? 'paper-copy' : undefined}
                    className="max-w-[52ch] text-body-md text-body"
                  >
                    {step.copy}
                  </p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="grid h-48 place-items-center rounded-lg bg-background p-6 lg:h-64"
              >
                <div className="h-32 lg:h-44">
                  <DeskArt stepKey={step.key} />
                </div>
              </div>
            </TabsContent>
          ))}
        </Card>
      </Tabs>
    </Band>
  );
}
