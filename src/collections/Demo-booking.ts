import type { CollectionConfig } from 'payload';
import { allow, hideFromAdmin } from '@/access/permissions';

export const DemoBooking: CollectionConfig = {
  slug: 'demobooking',
  // Bookings hold names and emails. The contact form writes them through
  // src/app/api/booking/route.ts (the local API, server side), so nothing
  // here needs to be open to the public.
  admin: { hidden: hideFromAdmin('demobooking') },
  access: {
    read: allow('demobooking', 'read'),
    update: allow('demobooking', 'update'),
    create: allow('demobooking', 'create'),
    delete: allow('demobooking', 'delete'),
  },
  fields: [
    {
      name: 'Name', // required
      type: 'text', // required
      required: true,
    },
    {
      name: 'Email', // required
      type: 'text', // required
      required: true,
    },
    {
      name: 'Date', // required
      type: 'text', // required
      required: true,
    },
    {
      name: 'Time', // required
      type: 'text', // required
      required: true,
    },
  ],
};
