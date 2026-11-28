// What a visitor can ask for help with, and when they are thinking of starting.
// The list order is the order the choices appear in and the order they are
// written into the message.
export const ENQUIRY_GOALS = [
  { key: 'ai', label: 'AI visibility' },
  { key: 'seo', label: 'SEO & search' },
  { key: 'social', label: 'Social media' },
  { key: 'paid', label: 'Paid campaigns' },
  { key: 'website', label: 'Website & content' },
  { key: 'academy', label: 'Learn at the academy' },
  { key: 'unsure', label: 'Help me decide' },
] as const;

export type GoalKey = (typeof ENQUIRY_GOALS)[number]['key'];

export const GOAL_LABELS: Record<GoalKey, string> = Object.fromEntries(
  ENQUIRY_GOALS.map((goal) => [goal.key, goal.label]),
) as Record<GoalKey, string>;

// The value is what goes into the message; the label is what the visitor reads.
export const ENQUIRY_TIMELINES = [
  { value: 'Ready to start', label: 'Ready to start' },
  { value: 'In 1-3 months', label: 'In 1–3 months' },
  { value: 'Just exploring', label: 'Just exploring' },
] as const;

export type Timeline = (typeof ENQUIRY_TIMELINES)[number]['value'];
