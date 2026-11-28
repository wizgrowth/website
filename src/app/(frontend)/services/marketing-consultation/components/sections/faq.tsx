import { ServiceFaq } from '../../../components/kit';
import { CONSULT_PAGE } from '../../constants/consult';

/** "Frequently asked questions.": the first question open, every answer in the HTML. The page's JSON-LD carries the same six questions. */
export function Faq() {
  return <ServiceFaq faqs={CONSULT_PAGE.faqs} />;
}
