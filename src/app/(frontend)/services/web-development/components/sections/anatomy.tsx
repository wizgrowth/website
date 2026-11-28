import { Accent, Band, BandHead } from '@/app/components/band/band';
import { PAGE_MAP_BLOCKS } from '../../constants/web';
import { PageMap } from '../page-map';

/**
 * "Design the decision before the decoration." (`#anatomy`): a tall page with its six jobs numbered on the left, the
 * six jobs as cards on the right. Hovering a card lights its block in the drawing (`PageMap` holds that one state).
 */
export function Anatomy() {
  return (
    <Band id="anatomy">
      <BandHead
        title={
          <>
            Design the decision <br />
            <Accent>before the decoration.</Accent>
          </>
        }
        lede={
          <p>
            Wireframes start with the information order and conversion path. The visual system comes
            after we know what each section needs to accomplish.
          </p>
        }
      />
      <PageMap blocks={PAGE_MAP_BLOCKS} />
    </Band>
  );
}
