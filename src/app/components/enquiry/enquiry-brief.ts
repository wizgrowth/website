import { EMAIL, whatsappUrl } from '@/app/constants/contact';
import { GOAL_LABELS } from './enquiry-goals';
import { normalizeWebsite, orderedGoals, type FormState } from './enquiry-form';

// The message a visitor sends. It is built here and handed to WhatsApp or the
// visitor's email app: nothing is sent from the page.

export function buildBrief({ goals, values }: Pick<FormState, 'goals' | 'values'>): string {
  const keys = orderedGoals(goals);
  const website = normalizeWebsite(values.website);
  const lines = [
    keys.length === 1 && keys[0] === 'academy'
      ? 'Hi WizGrowth - I would like to talk about learning with the academy.'
      : 'Hi WizGrowth - I would like to talk about growing my business.',
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ];
  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`);
  if (values.company.trim()) lines.push(`Business / project: ${values.company.trim()}`);
  if (website) lines.push(`Website: ${website}`);
  lines.push(`Interested in: ${keys.map((key) => GOAL_LABELS[key]).join(', ')}`);
  lines.push(`Timing: ${values.timeline || 'Not specified'}`, '', 'My goal:', values.goal.trim());
  return lines.join('\n');
}

export function whatsappBriefUrl(brief: string): string {
  return whatsappUrl(brief);
}

export function emailBriefUrl(
  brief: string,
  values: Pick<FormState['values'], 'company' | 'name'>,
): string {
  const subject = `Growth enquiry - ${values.company.trim() || values.name.trim()}`;
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
}
