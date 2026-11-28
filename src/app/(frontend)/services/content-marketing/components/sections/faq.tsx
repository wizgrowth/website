import { ServiceFaq } from '../../../components/kit';
import { CONTENT_PAGE } from '../../constants/content';

/** "Frequently asked questions.": the first question open. The same list is the FAQPage structured data. */
export function Faq() {
  return <ServiceFaq faqs={CONTENT_PAGE.faqs} />;
}
