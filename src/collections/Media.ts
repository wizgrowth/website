import type { CollectionConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { hidden: hideFromAdmin('media') },
  access: {
    read: publicRead('media'),
    create: allow('media', 'create'),
    update: allow('media', 'update'),
    delete: allow('media', 'delete'),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
};
