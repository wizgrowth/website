import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { LANES, type LaneKey } from '../../constants/demand';
import { KillArt, ScaleArt, TestArt } from '../demand-art';

const ART: Record<LaneKey, typeof TestArt> = { test: TestArt, kill: KillArt, scale: ScaleArt };

/**
 * "Test. Kill. Scale." (`#control-room`): the three states a campaign moves between, as three elevated tiles on a
 * dark band: the state, a flat drawing of it, its title and sentence, and the cards that sit in it.
 */
export function TestRoom() {
  return (
    <Band tone="dark" id="control-room">
      <BandHead
        tone="dark"
        title={
          <>
            Test. Kill. <Accent>Scale.</Accent>
          </>
        }
        lede={
          <p>
            Campaigns should move between these three states. Nothing gets protected because
            somebody liked the idea in a meeting.
          </p>
        }
      />
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3">
        {LANES.map((lane) => {
          const Art = ART[lane.key];
          return (
            <li key={lane.key} className="grid">
              <Card variant="dark-elevated" className="grid content-start gap-8 p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <span aria-hidden="true" className="font-serif text-display-sm text-primary">
                    {lane.number}
                  </span>
                  <span className="text-nav-link text-on-dark-soft">{lane.name}</span>
                </div>
                <div
                  aria-hidden="true"
                  className="grid h-32 place-items-center rounded-lg bg-surface-dark"
                >
                  <Art className="h-28 w-auto" />
                </div>
                <div className="grid gap-2">
                  <h3 className="font-serif text-display-sm">{lane.title}</h3>
                  <p className="text-body-md text-on-dark-soft">{lane.copy}</p>
                </div>
                <ul role="list" className="m-0 grid list-none gap-2 p-0">
                  {lane.cards.map((card) => (
                    <li key={card.label}>
                      <Card variant="dark" className="grid gap-2 p-4">
                        <p className="text-caption text-on-dark-soft">{card.label}</p>
                        <p className="text-body-sm text-on-dark">{card.text}</p>
                      </Card>
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
