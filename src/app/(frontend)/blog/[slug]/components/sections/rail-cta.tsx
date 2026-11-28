import { Card } from '@/app/components/ui/card';
import type { Offer } from '../../../constants/offers';
import { EnquiryButton } from '../../../components/enquiry-button';

/** The call to action under the contents rail (wide screens only), with the article's own offer, on a cream card. */
export function RailCta({
  offer,
  slug,
  title,
}: {
  offer: Offer;
  slug: string;
  title?: string | null;
}) {
  return (
    // One fixed-width column (`grid-cols-1` is minmax(0, 1fr)): an `auto` column let the no-wrap button push the text
    // and the button past the card's edge, where they were clipped. The rail is 288px wide (page.tsx) so the longest
    // offer label ("Discuss my local visibility", a 235px button) fits on one line inside the card's 24px padding;
    // the button may still wrap if a longer label is ever added.
    <Card className="mt-6 hidden grid-cols-1 gap-8 p-6 min-[1280px]:grid">
      <p className="text-nav-link text-muted-foreground">Make it your next step</p>
      <div className="grid gap-2">
        <h2 className="text-title-md">Good ideas work better in practice.</h2>
        <p className="text-body-sm text-body">Tell us what you want to improve.</p>
      </div>
      <EnquiryButton
        label={offer.label}
        goal={offer.goal}
        source={slug}
        brief={title ? `I would like to discuss: ${title}` : undefined}
        className="h-auto min-h-10 w-full justify-between whitespace-normal py-2 text-left"
      />
    </Card>
  );
}
