import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';

type FaqListProps = {
  faqs: readonly { question: string; answer: string }[];
  /** The page's own anchor, when it has one (the fees section's FAQ is `#faq`). */
  id?: string;
};

/**
 * The questions as the shadcn accordion, cards with the coral border when open (the home page's FAQ): every answer is
 * in the HTML (forceMount). Pass the list the FAQPage schema is built from.
 */
export function FaqList({ faqs, id }: FaqListProps) {
  return (
    <Accordion
      id={id}
      type="single"
      collapsible
      defaultValue={faqs[0]?.question}
      className="grid gap-2"
    >
      {faqs.map((faq) => (
        <AccordionItem key={faq.question} value={faq.question} variant="cards">
          <AccordionTrigger className="py-6">{faq.question}</AccordionTrigger>
          <AccordionContent forceMount>
            <p className="max-w-[62ch]">{faq.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
