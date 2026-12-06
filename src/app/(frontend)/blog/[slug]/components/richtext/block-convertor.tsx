import React from 'react';
import type { JSXConverters } from '@payloadcms/richtext-lexical/react';
import type { SerializedBlockNode } from '@payloadcms/richtext-lexical';
import type { InlineCtaBlock, PullQuoteBlock, StatCardBlock } from '@/payload-types';
import { WA_GROWTH } from '@/app/components/wg/constants';
import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { buttonVariants } from '@/app/components/ui/button';
import { normaliseLinkHref } from './link-href';

// The three in-body feature blocks an editor can place in an article: a statistic, a pull quote and a call to
// action. Styled with the design system's tokens for the blog's reading column. They sit inside the article body,
// whose element rules style only the rich text's own paragraphs and headings (not a block's), so a block sets its own text.

/** A statistic: a dark card with the figure large in serif and coral, the sentence and its source beside it. */
function StatCard({ figure, body, source }: StatCardBlock) {
  return (
    <div className="my-8 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-6 rounded-lg bg-surface-dark p-6 text-on-dark max-md:grid-cols-1 max-md:gap-3 md:p-8">
      <div className="font-serif text-display-md text-primary">{figure}</div>
      <div className="grid gap-2">
        <div className="text-body-md text-on-dark">{body}</div>
        {source && <span className="text-caption text-on-dark-soft">{source}</span>}
      </div>
    </div>
  );
}

/** A pull quote: the sentence in serif with the coral rule, the attribution under it. */
function PullQuote({ quote, attribution }: PullQuoteBlock) {
  return (
    <div className="my-8 grid gap-3 border-l-2 border-primary py-2 pl-6">
      <div className="font-serif text-display-sm text-foreground">{quote}</div>
      {attribution && <div className="text-body-sm text-muted-foreground">— {attribution}</div>}
    </div>
  );
}

/** A call to action inside the text: a cream card with the question in serif and the two buttons under it. */
function InlineCta({ label, whatsappLabel, secondaryLabel, secondaryHref }: InlineCtaBlock) {
  return (
    <div className="my-10 grid gap-8 rounded-lg bg-card p-6 md:p-8">
      <div className="text-nav-link text-muted-foreground">Talk to us</div>
      <h3 className="font-serif text-display-sm text-foreground">{label}</h3>
      <div className="flex flex-wrap items-center gap-3">
        <a href={WA_GROWTH} className={buttonVariants()}>
          <WhatsAppIcon /> {whatsappLabel || 'WhatsApp us'}
        </a>
        {secondaryLabel && (
          <a
            href={normaliseLinkHref(secondaryHref || '/contact/')}
            className={buttonVariants({ variant: 'outline' })}
          >
            {secondaryLabel}
          </a>
        )}
      </div>
    </div>
  );
}

type ArticleBlockNode =
  | SerializedBlockNode<StatCardBlock>
  | SerializedBlockNode<PullQuoteBlock>
  | SerializedBlockNode<InlineCtaBlock>;

export const blockConverter: JSXConverters<ArticleBlockNode> = {
  blocks: {
    statCard: ({ node }) => <StatCard {...node.fields} />,
    pullQuote: ({ node }) => <PullQuote {...node.fields} />,
    inlineCta: ({ node }) => <InlineCta {...node.fields} />,
  },
};
