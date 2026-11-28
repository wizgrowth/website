import { ServiceFaq } from '../../../components/kit';
import { DEMAND_PAGE } from '../../constants/demand';

/** "Frequently asked questions.": the first question open. The same list is the FAQPage structured data. */
export function Faq() {
  return <ServiceFaq faqs={DEMAND_PAGE.faqs} />;
}
