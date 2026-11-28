import { APIError, type CollectionConfig, type Field, type PayloadRequest } from 'payload';
import { email as validateEmail } from 'payload/shared';
import { RESOURCES, roleDefault, type Action } from '@/access/permissions';
import { isAdmin, roleOf, type Role } from '@/access/roles';

// People who can sign in to the admin panel. Three roles (the `Role` field): admin, user, guest. An admin is the root
// user and can do everything. For a user or a guest, an admin ticks on that person's profile (the "Permissions"
// section) what they may Create, Read, Update and Delete in each collection and page, and whether it is Hidden from their menu (src/access/permissions.ts).
// This collection is readable by anyone because the blog shows its authors (names, photos, bios); the email address
// is the exception (below).

const ACTION_LABEL: Record<Action, string> = {
  create: 'Create',
  read: 'Read',
  update: 'Update',
  delete: 'Delete',
  hide: 'Hide',
};

const permissionFields: Field[] = RESOURCES.map(
  (resource): Field => ({
    type: 'group',
    name: resource.key,
    label: resource.label,
    fields: [
      {
        type: 'row',
        fields: resource.actions.map(
          (action): Field => ({ name: action, type: 'checkbox', label: ACTION_LABEL[action] }),
        ),
      },
    ],
  }),
);

/** The ticks a person shows with when nothing has been ticked yet: what their role may do by default. */
const defaultPermissions = (role: Role) =>
  Object.fromEntries(
    RESOURCES.map((resource) => [
      resource.key,
      Object.fromEntries(
        resource.actions.map((action) => [action, roleDefault(role, resource.key, action)]),
      ),
    ]),
  );

const roleFromDoc = (doc: { Role?: string | null }): Role =>
  doc.Role === 'admin' ? 'admin' : doc.Role === 'guest' ? 'guest' : 'user';

const adminCount = (req: PayloadRequest, exceptId?: number | string) =>
  req.payload.count({
    collection: 'users',
    overrideAccess: true,
    where: {
      and: [{ Role: { equals: 'admin' } }, ...(exceptId ? [{ id: { not_equals: exceptId } }] : [])],
    },
    req,
  });

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'Role'],
  },
  auth: true,
  access: {
    create: ({ req: { user } }) => isAdmin(user),
    // Anyone may read (the blog's authors); a field-level rule below hides the email from the public.
    read: () => true,
    // An admin may change anyone; everyone else only their own account (and never their own role: see the field).
    update: ({ req: { user } }) => {
      if (isAdmin(user)) return true;
      if (!roleOf(user)) return false;
      return { id: { equals: user?.id } };
    },
    delete: ({ req: { user } }) => isAdmin(user),
  },
  hooks: {
    // An admin looking at a profile sees what the person can really do: a tick nobody has set yet shows as the role's
    // default (so a user who could always edit blog articles is not shown with an empty box).
    afterRead: [
      ({ doc, req }) => {
        if (!isAdmin(req.user) || roleFromDoc(doc) === 'admin') return doc;
        const defaults = defaultPermissions(roleFromDoc(doc)) as Record<
          string,
          Record<string, boolean>
        >;
        const stored = (doc.permissions ?? {}) as Record<string, Record<string, unknown> | null>;
        const permissions = Object.fromEntries(
          Object.entries(defaults).map(([resource, actions]) => [
            resource,
            Object.fromEntries(
              Object.entries(actions).map(([action, value]) => [
                action,
                typeof stored[resource]?.[action] === 'boolean'
                  ? stored[resource]?.[action]
                  : value,
              ]),
            ),
          ]),
        );
        return { ...doc, permissions };
      },
    ],
    // The first account of an empty system becomes its admin: a visitor who registers it cannot set a role
    // (only an admin may), so without this nobody could ever manage users.
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create' || doc.Role === 'admin') return doc;
        const { totalDocs } = await req.payload.count({
          collection: 'users',
          overrideAccess: true,
          req,
        });
        if (totalDocs !== 1) return doc;
        return req.payload.update({
          collection: 'users',
          id: doc.id,
          data: { Role: 'admin' },
          overrideAccess: true,
          req,
        });
      },
    ],
    // Never leave the system without an admin: the last admin cannot be demoted or deleted.
    beforeChange: [
      async ({ data, originalDoc, operation, req }) => {
        // Changing someone's role starts their ticks over for the new role, unless the same save also changed the ticks.
        if (operation === 'update' && originalDoc && data.Role && data.Role !== originalDoc.Role) {
          const touched =
            JSON.stringify(data.permissions ?? null) !==
            JSON.stringify(originalDoc.permissions ?? null);
          if (!touched) data.permissions = defaultPermissions(roleFromDoc(data));
        }
        if (
          operation === 'update' &&
          originalDoc?.Role === 'admin' &&
          data.Role &&
          data.Role !== 'admin'
        ) {
          const { totalDocs } = await adminCount(req, originalDoc.id);
          if (totalDocs === 0)
            throw new APIError(
              'There must be at least one admin. Make someone else an admin first.',
              400,
            );
        }
        return data;
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const doc = await req.payload.findByID({
          collection: 'users',
          id,
          depth: 0,
          overrideAccess: true,
          req,
        });
        if (doc?.Role !== 'admin') return;
        const { totalDocs } = await adminCount(req, id);
        if (totalDocs === 0)
          throw new APIError(
            'There must be at least one admin. Make someone else an admin first.',
            400,
          );
      },
    ],
  },
  fields: [
    // Declared (rather than the built-in one) only so its read access can be set: the address was readable by anyone
    // through the REST API and GraphQL (found 2026-11-28). Everything else is copied from the built-in field.
    {
      name: 'email',
      type: 'email',
      label: ({ t }) => t('general:email'),
      required: true,
      unique: true,
      validate: validateEmail,
      admin: { components: { Field: false } },
      hooks: {
        beforeChange: [({ value }) => (value ? value.toLowerCase().trim() : undefined)],
      },
      access: {
        read: ({ req: { user } }) => Boolean(user),
      },
    },
    { name: 'name', type: 'text', required: true, defaultValue: 'User' },
    {
      name: 'profilePicture',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'Role',
      type: 'select',
      defaultValue: 'user',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'User', value: 'user' },
        { label: 'Guest', value: 'guest' },
      ],
      admin: {
        description:
          'Admin: everything (the root user). User and Guest: only what is ticked in Permissions below.',
      },
      access: {
        create: ({ req: { user } }) => isAdmin(user),
        read: ({ req: { user } }) => isAdmin(user),
        update: ({ req: { user } }) => isAdmin(user),
      },
    },
    {
      name: 'permissions',
      type: 'group',
      label: 'Permissions',
      admin: {
        condition: (data) => data?.Role !== 'admin',
      },
      access: {
        create: ({ req: { user } }) => isAdmin(user),
        read: ({ req: { user } }) => isAdmin(user),
        update: ({ req: { user } }) => isAdmin(user),
      },
      fields: permissionFields,
    },
    {
      name: 'designation',
      type: 'text',
    },
    { name: 'description', type: 'textarea' },
    {
      name: 'socialMedia',
      type: 'group',
      fields: [
        { name: 'linkedIn', type: 'text' },
        { name: 'twitter', type: 'text' },
        { name: 'instagram', type: 'text' },
      ],
    },
  ],
};
