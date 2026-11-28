import { Accent, Band, BandHead } from '@/app/components/band/band';
import { ChatBubbleIcon, ImageIcon, PersonIcon } from '@/app/components/icons/radix-icons';
import { Card } from '@/app/components/ui/card';
import { PLATFORMS } from '../../constants/social';

// By meaning: a person for the professionals LinkedIn reaches, a picture for Instagram and YouTube, a chat for direct messages.
const ICONS = [PersonIcon, ImageIcon, ChatBubbleIcon] as const;

/** Where the conversations happen: three tiles on a cream band, the kind of conversation as the meta line. */
export function Platforms() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Where the conversations <br />
            <Accent>happen.</Accent>
          </>
        }
      />
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        {PLATFORMS.map((platform, index) => {
          const Icon = ICONS[index];
          return (
            <li key={platform.name} className="grid">
              <Card variant="outline" className="grid content-start gap-8 p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-foreground"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-nav-link text-muted-foreground">{platform.label}</span>
                </div>
                <h3 className="text-title-lg">{platform.name}</h3>
              </Card>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
