// The only file that imports from `@radix-ui/react-icons` (https://www.radix-ui.com/icons). Every icon the site
// uses is re-exported from here, so the library is imported in one place and the set can be seen at a glance.
// They are 15px glyphs on a pixel grid: size them with `className="size-4"` or `size-5` and colour them with the
// text colour (they use `currentColor`). Decorative by default: give the link or button around one its name.
// To use another icon, add it to this list; do not import the package anywhere else.
export {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowTopRightIcon,
  BackpackIcon,
  BarChartIcon,
  BookmarkIcon,
  ChatBubbleIcon,
  CheckCircledIcon,
  ClockIcon,
  CodeIcon,
  CounterClockwiseClockIcon,
  CubeIcon,
  DashboardIcon,
  EnvelopeClosedIcon,
  EyeOpenIcon,
  FileTextIcon,
  GearIcon,
  GlobeIcon,
  HamburgerMenuIcon,
  HeartIcon,
  ImageIcon,
  LayersIcon,
  LightningBoltIcon,
  Link2Icon,
  ListBulletIcon,
  LockClosedIcon,
  MagicWandIcon,
  MagnifyingGlassIcon,
  MixIcon,
  MobileIcon,
  Pencil2Icon,
  PersonIcon,
  PieChartIcon,
  ReaderIcon,
  RocketIcon,
  RulerSquareIcon,
  Share1Icon,
  StackIcon,
  TargetIcon,
  TimerIcon,
} from '@radix-ui/react-icons';

import type { ArrowRightIcon as AnyIcon } from '@radix-ui/react-icons';

/** The type of any icon in the list above (they all share one shape): use it for an `icon` prop. */
export type RadixIcon = typeof AnyIcon;
