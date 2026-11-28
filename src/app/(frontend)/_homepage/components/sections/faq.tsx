import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';
import { Medallion } from '@/app/components/pattern/medallion';
import { HOME_FAQS } from '../../constants/faqs';

/**
 * Three questions on a cream band, in one panel the full width of the container: the heading on the left, the
 * shadcn Accordion (as cards, the open one with the coral border) on the right, and in the empty bottom-left corner,
 * under the heading, a big circle of octagons and squares (the settled medallion recipe; a fixed pattern, nothing changes when a question
 * opens). On phones the circle sits at the bottom of the panel, so it is never behind the heading. The first question is open at first. The answers are always in the HTML (forceMount), so they read
 * without JavaScript and to search engines. The same list feeds the FAQPage structured data in page.tsx.
 */
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-muted py-16 md:py-24">
      <div className="container">
        <div className="relative isolate grid grid-cols-1 gap-12 overflow-clip rounded-xl bg-card p-8 lg:grid-cols-[4fr_7fr] lg:items-start lg:gap-16 lg:p-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Medallion
              tone="cream"
              kind="octagons"
              size={30}
              className="left-1/2 top-full w-[min(720px,210%)] -translate-x-1/2 -translate-y-1/3 lg:bottom-0 lg:left-0 lg:top-auto lg:w-[34%] xl:w-[40%] lg:-translate-x-1/2 lg:translate-y-1/2"
            />
          </div>

          <h2 id="faq-title" className="text-balance font-serif text-display-lg">
            Good questions.
            <br />
            Clear answers.
          </h2>

          <Accordion
            type="single"
            collapsible
            defaultValue={HOME_FAQS[0].question}
            className="grid content-start gap-2"
          >
            {HOME_FAQS.map((item) => (
              <AccordionItem key={item.question} value={item.question} variant="cards">
                <AccordionTrigger className="py-6">{item.question}</AccordionTrigger>
                <AccordionContent forceMount>
                  <p className="max-w-[62ch]">{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
