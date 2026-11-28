import { ServiceFaq } from '../../../components/kit';
import { SEO_PAGE } from '../../constants/seo';

/** "Frequently asked questions.": the first question open. The same list is the FAQPage structured data. */
export function Faq() {
  return <ServiceFaq faqs={SEO_PAGE.faqs} />;
}
