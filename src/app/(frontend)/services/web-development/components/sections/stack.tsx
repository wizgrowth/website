import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { BUILD_LAYERS } from '../../constants/web';
import { LayerArt } from '../web-art';

/** "Six layers. One page." (`#stack`): the build as six tiles on a dark band, each a drawing of the stack up to that layer. */
export function Stack() {
  return (
    <Band id="stack" tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            Six layers. <br />
            <Accent>One page.</Accent>
          </>
        }
      />
      <ol
        role="list"
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3"
      >
        {BUILD_LAYERS.map((layer, index) => (
          <li key={layer.number} className="grid">
            <Card variant="dark-elevated" className="grid content-start gap-8 p-6 md:p-8">
              <div
                aria-hidden="true"
                className="grid h-36 place-items-center rounded-lg bg-surface-dark"
              >
                <LayerArt level={index + 1} />
              </div>
              <div className="grid gap-2">
                <p className="flex items-baseline gap-3 text-nav-link text-on-dark-soft">
                  <span aria-hidden="true" className="text-primary">
                    {layer.number}
                  </span>
                  {layer.tag}
                </p>
                <h3 className="text-title-md">{layer.title}</h3>
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </Band>
  );
}
