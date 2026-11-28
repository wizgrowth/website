'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { FormDialogContent } from '@/app/components/form-dialog/form-dialog';
import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { Button } from '@/app/components/ui/button';
import { Dialog } from '@/app/components/ui/dialog';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select } from '@/app/components/ui/select';
import { Textarea } from '@/app/components/ui/textarea';

const DEFAULT_COURSE = 'Digital Marketing Course with AI';
const COURSES = [
  'Not sure yet',
  DEFAULT_COURSE,
  'Advanced Digital Marketing Mentorship',
  'Digital Marketing for Business Owners',
];
const WHATSAPP = 'https://wa.me/917907551261?text=';

const LeadSheetContext = createContext<{ openLead: (course?: string) => void } | null>(null);

/** Opens the academy's enquiry sheet with a course chosen. Call it from a button's click handler. */
export function useLeadSheet() {
  const context = useContext(LeadSheetContext);
  if (!context) throw new Error('useLeadSheet needs a <LeadSheetProvider>');
  return context;
}

/**
 * The academy's enquiry sheet and the context that opens it, on the shadcn Dialog (Radix traps focus, closes on
 * Escape and on a click outside, and locks the page's scroll). One step, WhatsApp first: name, WhatsApp number, the
 * course, an optional note; "Continue on WhatsApp" opens a chat with the message written. Nothing is sent from the
 * page. Render it once, around the academy pages; `LeadButton` opens it.
 */
export function LeadSheetProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [course, setCourse] = useState(COURSES[0]);
  const [error, setError] = useState('');
  const returnFocus = useRef<HTMLElement | null>(null);

  const openLead = useCallback((value?: string) => {
    const wanted = value || DEFAULT_COURSE;
    setCourse(COURSES.includes(wanted) ? wanted : DEFAULT_COURSE);
    returnFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openLead }), [openLead]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const note = String(data.get('note') ?? '').trim();
    if (!name || !phone) {
      setError('Please add your name and WhatsApp number.');
      return;
    }
    setError('');
    const lines = [
      'Hi WizGrowth Academy — I would like to enquire about a course.',
      '',
      `Name: ${name}`,
      `My WhatsApp number: ${phone}`,
      `Interested in: ${course}`,
    ];
    if (note) lines.push(`Note: ${note}`);
    const url = WHATSAPP + encodeURIComponent(lines.join('\n'));
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.assign(url);
  }

  return (
    <LeadSheetContext.Provider value={value}>
      {children}
      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setError('');
        }}
      >
        <FormDialogContent
          id="academy-lead"
          title={
            <>
              Start with a <span className="text-primary">hello.</span>
            </>
          }
          description="No long application. Tell us who you are and what you are interested in."
          points={[
            'This opens WhatsApp with your details filled in. Nothing is sent until you tap Send.',
          ]}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocus.current?.focus();
          }}
        >
          <div className="grid gap-8">
            <h3 id="academy-lead-title" className="text-title-md">
              A few details. That’s it.
            </h3>
            <form id="academy-lead-form" onSubmit={submit} noValidate className="grid gap-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="lead-name">Your name</Label>
                  <Input
                    id="lead-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    maxLength={100}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-phone">WhatsApp number</Label>
                  <Input
                    id="lead-phone"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    required
                    maxLength={24}
                  />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="lead-course">What are you interested in?</Label>
                  <Select
                    id="lead-course"
                    name="course"
                    value={course}
                    onChange={(event) => setCourse(event.target.value)}
                  >
                    {COURSES.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </Select>
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="lead-note">
                    Anything we should know? <span className="text-muted-foreground">Optional</span>
                  </Label>
                  <Textarea
                    id="lead-note"
                    name="note"
                    maxLength={500}
                    placeholder="Your background, goal, or a question..."
                  />
                </div>
              </div>
              <div className="grid gap-4">
                <div
                  id="lead-error"
                  role="alert"
                  aria-live="polite"
                  className="text-body-sm text-destructive empty:hidden"
                >
                  {error}
                </div>
                <Button type="submit" className="justify-self-start">
                  Continue on WhatsApp <WhatsAppIcon aria-hidden="true" />
                </Button>
              </div>
            </form>
          </div>
        </FormDialogContent>
      </Dialog>
    </LeadSheetContext.Provider>
  );
}
