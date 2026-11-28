'use client';

import { useRef, useState, type FormEvent } from 'react';
import { FormDialogContent } from '@/app/components/form-dialog/form-dialog';
import {
  BackpackIcon,
  ChatBubbleIcon,
  LayersIcon,
  MagicWandIcon,
  MagnifyingGlassIcon,
  MixIcon,
  TargetIcon,
  type RadixIcon,
} from '@/app/components/icons/radix-icons';
import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { Button } from '@/app/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/app/components/ui/collapsible';
import { Dialog } from '@/app/components/ui/dialog';
import { RadioGroup } from '@/app/components/ui/radio-group';
import { EMAIL, PHONE_DISPLAY } from '@/app/constants/contact';
import { trackEnquiryStart, trackEnquirySend } from './enquiry-analytics';
import { buildBrief, emailBriefUrl, whatsappBriefUrl } from './enquiry-brief';
import { FieldError, GoalTile, RadioPill, TextAreaField, TextField } from './enquiry-fields';
import { DEFAULT_NOTE, validateForm, type ErrorKey } from './enquiry-form';
import { ENQUIRY_GOALS, ENQUIRY_TIMELINES, type GoalKey, type Timeline } from './enquiry-goals';
import { useEnquiryDialog } from './enquiry-provider';

// Where focus goes for each kind of problem: the field itself, or the first choice for the goals.
const FIRST_PROBLEM: Record<ErrorKey, string> = {
  goals: '[role="checkbox"]',
  goal: '#enquiry-goal',
  name: '#enquiry-name',
  email: '#enquiry-email',
  phone: '#enquiry-phone',
  website: '#enquiry-website',
};

// An icon for each goal, chosen by what it is about.
const GOAL_ICONS: Record<GoalKey, RadixIcon> = {
  ai: MagicWandIcon,
  seo: MagnifyingGlassIcon,
  social: ChatBubbleIcon,
  paid: TargetIcon,
  website: LayersIcon,
  academy: BackpackIcon,
  unsure: MixIcon,
};

const ICON = 'fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]';

/**
 * The enquiry dialog. It prepares a message for WhatsApp or email, and sends
 * nothing itself. It is rendered once per page, inside <EnquiryProvider>.
 * Radix (through components/ui/dialog) traps focus, closes on Escape and on a click outside,
 * and locks the page's scroll.
 */
export function EnquiryDialog() {
  const { isOpen, setOpen, returnFocusRef, form, dispatch } = useEnquiryDialog();
  const { goals, values, errors, note } = form;
  const [moreOpen, setMoreOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Returns true when the form can be sent; otherwise shows every problem and
  // moves focus to the first one.
  function check(): boolean {
    const result = validateForm(form);
    dispatch({ type: 'set-errors', errors: result.errors });
    if (!result.first) return true;
    if (result.openMore) setMoreOpen(true);
    const target = result.first;
    // The optional details may have just opened; give them a frame to render.
    requestAnimationFrame(() =>
      contentRef.current?.querySelector<HTMLElement>(FIRST_PROBLEM[target])?.focus(),
    );
    return false;
  }

  function announce(channel: 'whatsapp' | 'email' | 'copy') {
    document.dispatchEvent(new CustomEvent('wg:enquiry', { detail: { channel } }));
    trackEnquirySend(channel);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!check()) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const channel = submitter?.getAttribute('data-channel') === 'email' ? 'email' : 'whatsapp';
    const brief = buildBrief(form);
    if (channel === 'email') {
      window.location.assign(emailBriefUrl(brief, values));
      dispatch({
        type: 'set-note',
        note: 'Your email app should open a draft. Review it and press Send there. If nothing opens, copy the message instead.',
      });
    } else {
      const opened = window.open(whatsappBriefUrl(brief), '_blank', 'noopener');
      dispatch({
        type: 'set-note',
        note: opened
          ? 'WhatsApp opened in a new tab with your message. Press Send there to finish.'
          : `WhatsApp could not open. Copy the message and send it to ${PHONE_DISPLAY}.`,
      });
    }
    announce(channel);
  }

  async function handleCopy() {
    if (!check()) return;
    try {
      await navigator.clipboard.writeText(buildBrief(form));
      dispatch({
        type: 'set-note',
        note: 'Message copied. Nothing has been sent; paste it wherever you like.',
      });
    } catch {
      dispatch({
        type: 'set-note',
        note: `Copy is unavailable here. Email ${EMAIL} or WhatsApp ${PHONE_DISPLAY} instead.`,
      });
    }
    announce('copy');
  }

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <FormDialogContent
        ref={contentRef}
        title={
          <>
            Where should
            <br />
            we <span className="text-primary">grow next?</span>
          </>
        }
        description="Choose what matters, tell us a little, and your message opens in WhatsApp or email for you to send."
        points={['Your details stay in this page until you choose WhatsApp or email.']}
        onOpenAutoFocus={(event) => {
          // Start at the heading, as before: a screen reader reads it, and nothing is pre-selected.
          event.preventDefault();
          contentRef.current
            ?.querySelector<HTMLElement>('[data-autofocus]')
            ?.focus({ preventScroll: true });
        }}
        onCloseAutoFocus={(event) => {
          // Give focus back to what opened the dialog, if it is still on the page.
          event.preventDefault();
          const back = returnFocusRef.current;
          if (back?.isConnected) back.focus({ preventScroll: true });
        }}
      >
        <form
          onSubmit={handleSubmit}
          onInput={(event) => {
            if (event.isTrusted) trackEnquiryStart();
          }}
          noValidate
          className="grid gap-8"
        >
          <fieldset className="m-0 grid gap-2 border-0 p-0">
            <legend className="mb-2 text-nav-link">
              Which areas would you like help with?{' '}
              <span className="text-muted-foreground">Choose at least one.</span>
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {ENQUIRY_GOALS.map((goal, index) => (
                <GoalTile
                  key={goal.key}
                  name="goals"
                  value={goal.key}
                  icon={GOAL_ICONS[goal.key]}
                  wide={index === ENQUIRY_GOALS.length - 1 && ENQUIRY_GOALS.length % 2 === 1}
                  checked={goals.includes(goal.key)}
                  onChange={(checked) => dispatch({ type: 'toggle-goal', goal: goal.key, checked })}
                  describedBy={errors.goals ? 'enquiry-goals-error' : undefined}
                >
                  {goal.label}
                </GoalTile>
              ))}
            </div>
            <FieldError id="enquiry-goals-error" message={errors.goals} />
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextAreaField
              id="enquiry-goal"
              name="goal"
              label="What would you like to change? *"
              placeholder="A sentence or two is enough."
              maxLength={1000}
              required
              fullWidth
              value={values.goal}
              error={errors.goal}
              onChange={(value) => dispatch({ type: 'set-field', field: 'goal', value })}
            />
            <TextField
              id="enquiry-name"
              name="name"
              label="Your name *"
              placeholder="What should we call you?"
              maxLength={100}
              autoComplete="name"
              required
              value={values.name}
              error={errors.name}
              onChange={(value) => dispatch({ type: 'set-field', field: 'name', value })}
            />
            <TextField
              id="enquiry-email"
              name="email"
              type="email"
              inputMode="email"
              label="Email address *"
              placeholder="you@company.com"
              maxLength={254}
              autoComplete="email"
              required
              value={values.email}
              error={errors.email}
              onChange={(value) => dispatch({ type: 'set-field', field: 'email', value })}
            />
          </div>

          <Collapsible
            open={moreOpen}
            onOpenChange={setMoreOpen}
            className="rounded-lg border border-border bg-card p-4 data-[state=open]:border-primary"
          >
            <CollapsibleTrigger className="group flex w-full cursor-pointer items-baseline gap-2 rounded-xs text-left text-title-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Add more detail <small className="text-caption text-muted-foreground">optional</small>
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="ml-auto size-3.5 self-center fill-none stroke-current [stroke-width:1.65] transition-transform group-data-[state=open]:rotate-180"
              >
                <path d="m3 6 5 5 5-5" />
              </svg>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <TextField
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  label="Phone / WhatsApp"
                  placeholder="+91 ..."
                  maxLength={25}
                  autoComplete="tel"
                  value={values.phone}
                  error={errors.phone}
                  onChange={(value) => dispatch({ type: 'set-field', field: 'phone', value })}
                />
                <TextField
                  id="enquiry-company"
                  name="company"
                  label="Business / project"
                  placeholder="Your brand name"
                  maxLength={100}
                  autoComplete="organization"
                  value={values.company}
                  onChange={(value) => dispatch({ type: 'set-field', field: 'company', value })}
                />
                <TextField
                  id="enquiry-website"
                  name="website"
                  inputMode="url"
                  label="Website"
                  placeholder="yourbrand.com"
                  maxLength={220}
                  autoComplete="url"
                  fullWidth
                  value={values.website}
                  error={errors.website}
                  onChange={(value) => dispatch({ type: 'set-field', field: 'website', value })}
                />
                <fieldset className="col-span-full m-0 grid gap-2 border-0 p-0">
                  <legend className="mb-2 text-nav-link">When are you thinking?</legend>
                  <RadioGroup
                    name="timeline"
                    value={values.timeline}
                    onValueChange={(value) =>
                      dispatch({ type: 'set-timeline', value: value as Timeline })
                    }
                    className="flex flex-wrap gap-2"
                  >
                    {ENQUIRY_TIMELINES.map((timeline) => (
                      <RadioPill key={timeline.value} value={timeline.value}>
                        {timeline.label}
                      </RadioPill>
                    ))}
                  </RadioGroup>
                </fieldset>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <div className="grid gap-4">
            <div className="flex flex-wrap gap-3">
              <Button type="submit" data-channel="whatsapp" className="flex-[1_1_220px]">
                <WhatsAppIcon />
                Send on WhatsApp
              </Button>
              <Button
                type="submit"
                variant="outline"
                data-channel="email"
                className="flex-[1_1_220px]"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className={ICON}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                Send by email
              </Button>
            </div>
            <p role="status" className="text-body-sm text-muted-foreground">
              {note || DEFAULT_NOTE}
            </p>
            <Button type="button" variant="link" onClick={handleCopy}>
              Copy the message instead
            </Button>
          </div>
        </form>
      </FormDialogContent>
    </Dialog>
  );
}
