// Shown on the page and, word for word, in the FAQ structured data: page.tsx
// imports this list for the schema, so the two can never drift apart.
export const HOME_FAQS = [
  {
    question: 'Where would we start?',
    answer:
      'With a conversation about your goals, what’s working, and what isn’t. The first step is to agree on the problem worth solving, not to add another channel to your list.',
  },
  {
    question: 'Do all three disciplines need to be involved?',
    answer:
      'Not necessarily. The right starting point depends on the problem. Search, demand and AI visibility can support each other, but the plan should follow your priorities.',
  },
  {
    question: 'What does progress look like?',
    answer:
      'We agree on the measures that matter before the work begins. Then we review the evidence together, including what needs to change. No guaranteed rankings or one-size-fits-all growth promises.',
  },
] as const;
