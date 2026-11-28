// Pure helpers for the booking form: no state, no browser APIs.

/** The booking API's own rule (`src/app/api/booking/route.ts`), so what passes here is accepted there. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type BookingDetails = { name: string; email: string };
export type DetailErrors = Partial<Record<keyof BookingDetails, string>>;

/** Every problem at once. An empty object means the details can be used. */
export function validateDetails(details: BookingDetails): DetailErrors {
  const errors: DetailErrors = {};
  if (!details.name.trim()) errors.name = 'Name is required';
  const email = details.email.trim();
  if (!email) errors.email = 'Email is required';
  else if (!EMAIL.test(email)) errors.email = 'Invalid email format';
  return errors;
}

/** "Friday, November 28, 2026": how the chosen day is shown back to the visitor. */
export function formatBookingDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}
