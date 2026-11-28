import type { ReactNode } from 'react';
import { HeroAccent, HeroCard, HeroTail, PageHero } from '@/app/components/page-hero/page-hero';
import { buttonVariants } from '@/app/components/ui/button';

export { HeroAccent, HeroTail };

export type HeroAction = {
  href: string;
  label: string;
  /** Opens in a new tab (WhatsApp). */
  external?: boolean;
};

type ServiceHeroProps = {
  /** The `h1`'s content: the words, a `HeroAccent`, and (optionally) a `HeroTail`. */
  title: ReactNode;
  copy: string;
  /** The coral button. */
  primary: HeroAction;
  /** The outline button. */
  secondary: HeroAction;
  /** The small muted line under the buttons. */
  note?: string;
  /** The left half of the card: what the service focuses on, as `HeroProof`. */
  proof: ReactNode;
  /** The right half of the card: the picture of the service doing its job. */
  children: ReactNode;
};

/**
 * The first section of every service page, the home hero's composition (like the academy's): the headline, one
 * paragraph and two buttons, centred; then one wide dark card at container width on a coral glow, with a
 * `kagome` medallion behind it. The card holds the service's proof points on the left and a picture of the
 * service doing its job on the right. Nothing moves.
 */
export function ServiceHero({
  title,
  copy,
  primary,
  secondary,
  note,
  proof,
  children,
}: ServiceHeroProps) {
  return (
    <PageHero
      title={title}
      copy={copy}
      note={note}
      actions={
        <>
          <a href={primary.href} className={buttonVariants()} {...external(primary)}>
            {primary.label}
          </a>
          <a
            href={secondary.href}
            className={buttonVariants({ variant: 'outline' })}
            {...external(secondary)}
          >
            {secondary.label}
          </a>
        </>
      }
      card={
        <HeroCard
          kind="kagome"
          size={20}
          medallionClassName="-left-24 right-auto lg:left-0 lg:right-auto lg:-translate-x-[38%]"
        >
          {proof}
          {children}
        </HeroCard>
      }
    />
  );
}

function external(action: HeroAction) {
  return action.external ? { target: '_blank', rel: 'noopener' } : {};
}

type Proof = { label: string; value: string };

/** The proof points in the hero card: each a hairline, its label small and quiet, its value under it. */
export function HeroProof({ items }: { items: readonly Proof[] }) {
  return (
    <dl className="m-0 grid content-center gap-6">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid content-start gap-2 border-t border-surface-dark-elevated pt-4"
        >
          <dt className="text-caption text-on-dark-soft">{item.label}</dt>
          <dd className="m-0 text-title-md text-on-dark">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
