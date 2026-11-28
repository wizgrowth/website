import { Band, BandHead } from '@/app/components/band/band';
import { FaqList } from '@/app/components/faq-list/faq-list';

type ServiceFaqProps = {
  faqs: readonly { question: string; answer: string }[];
  tone?: 'canvas' | 'cream';
};

/** "Frequently asked questions.": its own band, the first question open, every answer in the HTML. The same list is the FAQPage schema. */
export function ServiceFaq({ faqs, tone = 'cream' }: ServiceFaqProps) {
  return (
    <Band tone={tone}>
      <BandHead title="Frequently asked questions." />
      <FaqList faqs={faqs} />
    </Band>
  );
}
