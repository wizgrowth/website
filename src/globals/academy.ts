import type { GlobalConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';
import { revalidateHook } from '@/lib/revalidate';

export const Academy: GlobalConfig = {
  slug: 'academy',
  admin: { hidden: hideFromAdmin('academy') },
  access: {
    read: publicRead('academy'),
    update: allow('academy', 'update'),
  },
  fields: [
    {
      name: 'Title', // required
      type: 'text', // required
      required: true,
    },
  ],
  hooks: {
    afterChange: [revalidateHook(['/academy'])],
  },
};
