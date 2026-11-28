import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { ISSUE_PIECES } from '../../constants/content';
import { IssueArt } from '../content-art';

/** "A month should read like an issue, not a queue.": one anchor, two supports, one refresh, as three tiles with a drawing each. */
export function Rhythm() {
  return (
    <Band id="rhythm" tone="cream">
      <BandHead
        title={
          <>
            A month should read like an issue, <br />
            <Accent>not a queue.</Accent>
          </>
        }
      />
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        {ISSUE_PIECES.map((piece) => (
          <li key={piece.label} className="grid">
            <Card variant="outline" className="grid content-start gap-8 p-6 md:p-8">
              <div
                aria-hidden="true"
                className="relative grid h-48 place-items-center rounded-lg bg-card"
              >
                <span className="absolute left-4 top-4 text-caption text-muted-foreground">
                  {piece.label}
                </span>
                <div className="h-36">
                  <IssueArt label={piece.label} />
                </div>
              </div>
              <div className="grid gap-2">
                <h3 className="text-title-md">{piece.title}</h3>
                <p className="text-body-md text-body">{piece.copy}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Band>
  );
}
