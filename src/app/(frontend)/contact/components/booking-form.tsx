'use client';

import { useState, type FormEvent } from 'react';
import { TextField } from '@/app/components/enquiry/enquiry-fields';
import { Button } from '@/app/components/ui/button';
import { Calendar } from '@/app/components/ui/calendar';
import { Card } from '@/app/components/ui/card';
import { TIME_SLOTS } from '../constants/contact';
import {
  formatBookingDate,
  validateDetails,
  type BookingDetails,
  type DetailErrors,
} from '../lib/booking';

type Status = 'idle' | 'saving' | 'booked';

// The small line above a step: quiet, like the meta line of any text block.
const STEP_LABEL = 'text-nav-link text-muted-foreground';

// A time slot is an outline button; the chosen one has the coral border (the system's selected state).
const SLOT =
  'h-11 rounded-md border border-border bg-background text-nav-link tabular-nums text-foreground transition-colors hover:bg-secondary aria-pressed:border-primary aria-pressed:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/**
 * The booking form: your details, then a date, then a time, then "Booked". The slot is saved only when all
 * four are chosen, and "Booked" appears only after the server says it was stored. The first state (the two
 * fields) is in the server HTML. It sits in an outline card; the calendar is the shadcn one in `ui/calendar`.
 */
export function BookingForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<DetailErrors>({});
  const [details, setDetails] = useState<BookingDetails | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [saveError, setSaveError] = useState('');
  // Days from today up to six months ahead are offered.
  const [range] = useState(() => {
    const from = new Date();
    const to = new Date();
    to.setMonth(from.getMonth() + 6);
    return { from, to };
  });

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateDetails({ name, email });
    setErrors(found);
    const first = found.name ? 'booking-name' : found.email ? 'booking-email' : null;
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setDetails({ name, email });
  }

  function pickDate(day: Date | undefined) {
    if (!day) return;
    setDate(day);
    setTime(null);
  }

  async function confirm() {
    if (!details || !date || !time) return;
    setStatus('saving');
    setSaveError('');
    try {
      const response = await fetch('/api/booking/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...details, date: date.toDateString(), time }),
      });
      if (!response.ok) throw new Error(`Booking request failed with status ${response.status}`);
      setStatus('booked');
    } catch (error) {
      console.error('Error sending booking data to backend:', error);
      setSaveError('That slot could not be saved. Please try again, or message us on WhatsApp.');
      setStatus('idle');
    }
  }

  return (
    <Card
      variant="outline"
      className="grid w-[min(100%,460px)] gap-6 p-4 shadow-[0_1px_3px_rgba(20,20,19,0.08)] sm:p-8"
    >
      {!details ? (
        <form onSubmit={submitDetails} noValidate className="grid gap-6">
          <div className="grid gap-4">
            <TextField
              id="booking-name"
              name="name"
              label="Your name"
              placeholder="Enter your name"
              autoComplete="name"
              maxLength={200}
              value={name}
              onChange={setName}
              error={errors.name}
            />
            <TextField
              id="booking-email"
              name="email"
              type="email"
              inputMode="email"
              label="Your email"
              placeholder="you@company.com"
              autoComplete="email"
              maxLength={200}
              value={email}
              onChange={setEmail}
              error={errors.email}
            />
          </div>
          <Button type="submit" className="justify-self-start">
            Choose a date and time
          </Button>
        </form>
      ) : !date ? (
        <div className="grid gap-4">
          <p className={STEP_LABEL}>Step 2 of 3 · Pick a date</p>
          <Calendar mode="single" onSelect={pickDate} fromDate={range.from} toDate={range.to} />
        </div>
      ) : status !== 'booked' ? (
        <div className="grid gap-4">
          <p className={STEP_LABEL}>Step 3 of 3 · Pick a time on {formatBookingDate(date)}</p>
          <div
            role="group"
            aria-label="Available times"
            className="grid grid-cols-3 gap-2 sm:grid-cols-4"
          >
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTime(slot)}
                aria-pressed={slot === time}
                className={SLOT}
              >
                {slot}
              </button>
            ))}
          </div>
          {time ? (
            <div className="grid justify-items-start gap-3">
              <Button type="button" onClick={confirm} disabled={status === 'saving'}>
                {status === 'saving' ? 'Saving…' : `Confirm ${time}`}
              </Button>
              {saveError ? (
                <p role="alert" className="text-body-sm text-destructive">
                  {saveError}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : (
        <div role="status" className="grid gap-4 rounded-lg bg-secondary p-4">
          <p className={STEP_LABEL}>Booked</p>
          <div className="grid gap-2">
            <p className="text-title-sm text-foreground">Your growth call is scheduled.</p>
            <p className="text-body-md text-body">
              {formatBookingDate(date)} at {time} IST. We’ll confirm by email; reply to it if you
              need to move the slot.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}
