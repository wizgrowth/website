import type {
  SerializedEditorState,
  SerializedLexicalNode,
} from '@payloadcms/richtext-lexical/lexical';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';
import { Card } from '@/app/components/ui/card';
import { RichTextConverterComponent } from '@/payload-components/richtext/richtext-convertor';
import type { BlogInner } from '@/payload-types';
import { EnquiryButton } from '../../../components/enquiry-button';
import { offerFor } from '../../../constants/offers';
import { Publisher } from './author';

export type ArticleContent = SerializedEditorState<SerializedLexicalNode> | null | undefined;

// The rich-text body's typography, every style one of the design system's tokens: running text body-md, the
// section heading serif display-md, the sub-headings title-lg and title-md, quotes serif display-sm with the
// coral rule, links coral. Emphasis is `title-sm` (16/500), not a bold. The space between paragraphs is 16. The element
// rules apply to the rich text's own children only (`>div>`), so the in-body blocks (stat card, pull quote, inline
// call to action) set their own text.
const BODY = [
  '[&>div>p]:mb-4 [&>div>p]:text-body-md [&>div>p]:text-body',
  '[&>div>h2]:mb-4 [&>div>h2]:mt-12 [&>div>h2]:scroll-mt-40 min-[1280px]:[&>div>h2]:scroll-mt-24 [&>div>h2]:font-serif [&>div>h2]:text-display-md [&>div>h2]:text-foreground [&>div>h2:first-child]:mt-0',
  '[&>div>h3]:mb-3 [&>div>h3]:mt-8 [&>div>h3]:text-title-lg [&>div>h3]:text-foreground',
  '[&>div>h4]:mb-2 [&>div>h4]:mt-6 [&>div>h4]:text-title-md [&>div>h4]:text-foreground',
  '[&>div>ol]:mb-6 [&>div>ol]:mt-4 [&>div>ol]:list-decimal [&>div>ol]:pl-6 [&>div>ul]:mb-6 [&>div>ul]:mt-4 [&>div>ul]:list-disc [&>div>ul]:pl-6',
  '[&_li]:mb-2 [&_li]:pl-1 [&_li]:text-body-md [&_li]:text-body',
  '[&_strong]:text-title-sm [&_strong]:text-foreground',
  '[&>div>blockquote]:my-8 [&>div>blockquote]:border-l-2 [&>div>blockquote]:border-primary [&>div>blockquote]:py-2 [&>div>blockquote]:pl-6 [&>div>blockquote]:font-serif [&>div>blockquote]:text-display-sm [&>div>blockquote]:text-foreground',
  '[&_p>a]:text-primary-active [&_p>a]:underline [&_p>a]:underline-offset-4 [&_li>a]:text-primary-active [&_li>a]:underline [&_li>a]:underline-offset-4',
  '[&_hr]:my-8 [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-border [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg',
  '[&_table]:mb-8 [&_table]:mt-4 [&_table]:w-full [&_table]:border-collapse [&_table]:text-body-sm',
  '[&_td]:border-b [&_td]:border-border [&_td]:px-3 [&_td]:py-4 [&_td]:text-left [&_td]:align-top',
  '[&_th]:bg-surface-dark [&_th]:px-3 [&_th]:py-4 [&_th]:text-left [&_th]:align-top [&_th]:text-nav-link [&_th]:text-on-dark',
].join(' ');

/** The TL;DR: a short list of answers above the body, on a cream card (a small line, then the list 16 below). */
export function Tldr({ post }: { post: BlogInner }) {
  const items = post.tldr ?? [];
  if (items.length === 0) return null;
  return (
    <Card className="mb-8 grid gap-4 p-6 md:p-8">
      <p className="text-nav-link text-muted-foreground">TL;DR · The short answer</p>
      <ul className="m-0 grid list-none gap-2 p-0">
        {items.map((item) => (
          <li key={item.id ?? item.text} className="text-body-md text-body">
            {item.label && <strong className="text-title-sm text-foreground">{item.label} </strong>}
            {item.text}
          </li>
        ))}
      </ul>
    </Card>
  );
}

/**
 * The article's FAQ as the shadcn accordion (a ruled list): every answer is in the HTML (forceMount), so they read
 * without scripts and to search engines.
 */
export function Faqs({ post }: { post: BlogInner }) {
  const items = (post.faqs ?? []).filter((f) => f.question && f.answer);
  if (items.length === 0) return null;
  return (
    <section
      aria-label="Frequently asked questions"
      className="mt-12 grid gap-4 border-t border-border pt-8"
    >
      <h2 id="faq" className="font-serif text-display-md">
        Frequently asked questions
      </h2>
      <Accordion
        type="single"
        collapsible
        defaultValue={items[0].id ?? items[0].question ?? undefined}
      >
        {items.map((item) => (
          <AccordionItem key={item.id ?? item.question} value={item.id ?? item.question ?? ''}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent forceMount>
              <p className="max-w-[62ch]">{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

/**
 * The call to action at the end of the body, chosen by the article's topic: a dark card (the bento's dark tile)
 * with the page's coral button, so small text sits on the dark and never on a coral surface. The text recipe:
 * [small line] [title and sentence] [actions] [fine print].
 */
export function ContextCta({ post }: { post: BlogInner }) {
  const offer = offerFor(post);
  return (
    <Card variant="dark" className="mt-12 grid gap-8 rounded-xl p-6 md:p-8">
      <p className="text-nav-link text-on-dark-soft">Put this into practice</p>
      <div className="grid gap-3">
        <h2 className="font-serif text-display-sm">{offer.title}</h2>
        <p className="max-w-[52ch] text-body-md text-on-dark-soft">{offer.copy}</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <EnquiryButton
          label={offer.label}
          goal={offer.goal}
          source={post.slug}
          brief={post.title ? `I would like to discuss: ${post.title}` : undefined}
        />
        {offer.whatsapp && (
          <a
            className="inline-flex items-center gap-2 rounded-xs text-nav-link text-on-dark underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={offer.whatsapp}
          >
            or WhatsApp us <ArrowTopRightIcon aria-hidden="true" />
          </a>
        )}
      </div>
      <small className="max-w-[52ch] text-caption text-on-dark-soft">
        Choose your goals, add your brief, then review an email or WhatsApp draft. You decide when
        to send.
      </small>
    </Card>
  );
}

/** The reading column: TL;DR, the rich-text body, FAQs, the topic's call to action and the author. */
export function Prose({ post, content }: { post: BlogInner; content: ArticleContent }) {
  return (
    <article
      data-article-body
      className="mx-auto w-full min-w-0 max-w-[780px] min-[1280px]:col-start-2"
    >
      <Tldr post={post} />
      <div className={BODY}>{content && <RichTextConverterComponent data={content} />}</div>
      <Faqs post={post} />
      <ContextCta post={post} />
      <Publisher post={post} />
    </article>
  );
}
