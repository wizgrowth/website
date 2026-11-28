import { ServiceFaq } from '../../../components/kit';
import { AI_PAGE } from '../../constants/ai';

/** "Frequently asked questions.": the first question open. The same list is the FAQPage structured data. */
export function Faq() {
  return <ServiceFaq faqs={AI_PAGE.faqs} />;
}
