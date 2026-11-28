// The tick and the cross, from lucide (shadcn's own icon set, which the `ui/` files already use). Radix's tick is drawn on
// a slant (its long stroke is much steeper than its short one) and reads as tilted; lucide's is a symmetric check (both
// strokes at 45 degrees). Use these two for ticks and crosses; every other generic icon still comes from `radix-icons.ts`.
// They are stroke icons that use `currentColor`: size them with `size-4` or `size-5`.
export { Check as TickIcon, X as CrossIcon } from 'lucide-react';
