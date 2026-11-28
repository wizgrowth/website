import { Band, BandHead } from '@/app/components/band/band';
import { FaqList } from '@/app/components/faq-list/faq-list';
import { FAQS } from '../../constants/course';

/** "Frequently asked questions": the same list the FAQPage structured data uses, on a cream band. */
export function Faq() {
  return (
    <Band id="faq" tone="cream">
      <BandHead title="Frequently asked questions." />
      <FaqList faqs={FAQS} />
    </Band>
  );
}
