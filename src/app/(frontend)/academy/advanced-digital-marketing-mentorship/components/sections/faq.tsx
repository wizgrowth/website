import { Band, BandHead } from '@/app/components/band/band';
import { FaqList } from '@/app/components/faq-list/faq-list';
import { FAQS } from '../../constants/mentorship';

/** "Frequently asked questions": a band of its own (a major section is never folded into another), on cream. The same list the FAQPage structured data uses. */
export function Faq() {
  return (
    <Band id="faq" tone="cream">
      <BandHead title="Frequently asked questions." />
      <FaqList faqs={FAQS} />
    </Band>
  );
}
