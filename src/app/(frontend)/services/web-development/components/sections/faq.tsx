import { ServiceFaq } from '../../../components/kit';
import { WEB_PAGE } from '../../constants/web';

/** "Frequently asked questions.": the first question open. The same list is the FAQPage structured data. */
export function Faq() {
  return <ServiceFaq faqs={WEB_PAGE.faqs} />;
}
