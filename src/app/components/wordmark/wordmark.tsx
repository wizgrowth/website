import { cn } from '@/lib/utils';

// The WizGrowth wordmark (the brand name is written with a capital W and G, everywhere): the one piece of text outside the type scale (a logo is not copy). It is set in
// the display serif at a fixed size, so it lives here, once, and the pages never style it themselves.
// The folder is outside the lint rule that bans loose type utilities (eslint.config.mjs) on purpose.
const SIZES = {
  md: 'text-[1.625rem]',
  lg: 'text-[2rem]',
  // The footer's signature: the wordmark as wide as its parent. Sized in `cqw` (container query width), so the
  // parent must set `container-type: inline-size` (`[container-type:inline-size]`). It is NOT sized from the
  // viewport: the page container is capped at 768px between 768 and 1023px, so a viewport size overflowed there.
  // The word "WizGrowth" is 4.64 times its font size wide (it was 4.17 when the name was set in lower case, which the
  // brand name is not), so 21.1cqw fills 98% of the parent. A little tighter because it is so large. If the
  // word or the font changes, measure it again: a size taken from the old width overflows the page sideways.
  xl: 'text-[length:clamp(3rem,21.1cqw,15.25rem)] tracking-[-0.035em]',
} as const;

export function Wordmark({
  size = 'md',
  className,
}: {
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span className={cn('font-serif leading-none tracking-[-0.5px]', SIZES[size], className)}>
      WizGrowth
    </span>
  );
}
