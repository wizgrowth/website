import { ServiceFaq } from '../../../components/kit';
import { SOCIAL_PAGE } from '../../constants/social';

/** "Frequently asked questions.": the first question open. The same list is the FAQPage structured data. */
export function Faq() {
  return <ServiceFaq faqs={SOCIAL_PAGE.faqs} />;
}
