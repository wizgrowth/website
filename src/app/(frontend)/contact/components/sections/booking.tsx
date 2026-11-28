import { Medallion } from '@/app/components/pattern/medallion';
import { BookingForm } from '../booking-form';

/**
 * The booking, on a cream band: an editorial header (the headline left, the sentence right), then
 * one wide cream panel at container width with a stars medallion centred behind the form card (the settled
 * recipe: cream, a medallion much bigger than the card on it). On phones the panel's side padding is small so
 * the calendar keeps 40px days.
 */
export function Booking() {
  return (
    <section
      id="book-demo"
      aria-labelledby="booking-title"
      className="scroll-mt-24 bg-muted py-16 md:py-24"
    >
      <div className="container grid grid-cols-1 gap-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
          <h2
            id="booking-title"
            className="max-w-[20ch] text-balance font-serif text-display-lg lg:col-span-7"
          >
            Pick a time that suits you
          </h2>
          <p className="max-w-[52ch] text-pretty text-title-md text-body-strong lg:col-span-5 lg:col-start-8">
            A free 30-minute growth call with Vismaya Babu, founder of WizGrowth. Leave your name
            and email, choose a date and time, and we confirm by email.
          </p>
        </div>

        <div className="relative isolate grid place-items-center overflow-clip rounded-xl bg-card px-2 py-8 sm:px-8 lg:min-h-[560px] lg:px-16 lg:py-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Medallion
              tone="cream"
              kind="stars"
              size={42}
              className="left-1/2 top-1/2 w-[min(820px,170%)] -translate-x-1/2 -translate-y-1/2"
            />
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
