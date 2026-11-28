import { cn } from '@/lib/utils';

// The wizgrowth wordmark: the one piece of text outside the type scale (a logo is not copy). It is set in
// the display serif at a fixed size, so it lives here, once, and the pages never style it themselves.
// The folder is outside the lint rule that bans loose type utilities (eslint.config.mjs) on purpose.
const SIZES = {
  md: 'text-[1.625rem]',
  lg: 'text-[2rem]',
  // The footer's signature: the wordmark as wide as its parent. Sized in `cqw` (container query width), so the
  // parent must set `container-type: inline-size` (`[container-type:inline-size]`). It is NOT sized from the
  // viewport: the page container is capped at 768px between 768 and 1023px, so a viewport size overflowed there.
  // The word is 4.17 times its font size wide, so 23.6cqw fills 98% of the parent. A little tighter because it
  // is so large.
  xl: 'text-[length:clamp(3rem,23.6cqw,17.25rem)] tracking-[-0.035em]',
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
      wizgrowth
    </span>
  );
}
