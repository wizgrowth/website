import type { Access, PayloadRequest } from 'payload';
import { roleOf, type Role } from './roles';

// What an admin can switch on for each person, on that person's profile (the "Permissions" section of a user, shown
// only for the roles user and guest). Admins are the root user: they can always do everything and have no ticks.
// This list is the single source of truth: the profile's ticks are built from it and every access rule reads from it.
//
//   Create / Read / Update / Delete   what the person may do (Read is find and get). The public website and the public
//                                     API keep reading blog articles, service pages, media and the page contents
//                                     without signing in; Read decides what a SIGNED-IN user or guest may read.
//   Hide                              the collection or page is left out of that person's admin menu: they cannot
//                                     see it exists.

export type Action = 'create' | 'read' | 'update' | 'delete' | 'hide';

const COLLECTION_ACTIONS = ['create', 'read', 'update', 'delete', 'hide'] as const;
const GLOBAL_ACTIONS = ['read', 'update', 'hide'] as const;

export const RESOURCES = [
  { key: 'blogInner', label: 'Blog articles', actions: COLLECTION_ACTIONS },
  { key: 'servicePages', label: 'Service pages', actions: COLLECTION_ACTIONS },
  { key: 'media', label: 'Media library', actions: COLLECTION_ACTIONS },
  { key: 'demobooking', label: 'Demo bookings', actions: COLLECTION_ACTIONS },
  { key: 'homepage', label: 'Home page', actions: GLOBAL_ACTIONS },
  { key: 'contact', label: 'Contact page', actions: GLOBAL_ACTIONS },
  { key: 'services', label: 'Services page', actions: GLOBAL_ACTIONS },
  { key: 'blogHome', label: 'Blog index page', actions: GLOBAL_ACTIONS },
  { key: 'academy', label: 'Academy page', actions: GLOBAL_ACTIONS },
] as const satisfies readonly { key: string; label: string; actions: readonly Action[] }[];

export type ResourceKey = (typeof RESOURCES)[number]['key'];

/**
 * What a person may do when nobody has ticked anything for them yet (accounts made before this existed, or made through
 * the API). A user keeps what every signed-in user could do before roles, so nobody loses anything when this ships;
 * a guest may read what the public can already read and change nothing, and does not see bookings (people's details).
 */
export function roleDefault(role: Role, resource: ResourceKey, action: Action): boolean {
  if (action === 'hide') return role === 'guest' && resource === 'demobooking';
  if (role === 'admin' || role === 'user') return true;
  return action === 'read' && resource !== 'demobooking';
}

type Person = PayloadRequest['user'];

const stored = (user: Person, resource: ResourceKey, action: Action): unknown =>
  (user as { permissions?: Record<string, Record<string, unknown>> }).permissions?.[resource]?.[
    action
  ];

/** Whether this person may do this to this thing: admins always; others as ticked on their profile, else the default. */
export function can(user: Person, resource: ResourceKey, action: Exclude<Action, 'hide'>): boolean {
  const role = roleOf(user);
  if (!role) return false;
  if (role === 'admin') return true;
  const value = stored(user, resource, action);
  return typeof value === 'boolean' ? value : roleDefault(role, resource, action);
}

/** `create: allow('blogInner', 'create')` */
export const allow =
  (resource: ResourceKey, action: Exclude<Action, 'hide'>): Access =>
  ({ req }) =>
    can(req.user, resource, action);

/** Whether the thing is left out of this person's admin menu (the Hide tick). Admins never have anything hidden. */
export function isHidden(user: Person, resource: ResourceKey): boolean {
  const role = roleOf(user);
  if (!role || role === 'admin') return false;
  const value = stored(user, resource, 'hide');
  return typeof value === 'boolean' ? value : roleDefault(role, resource, 'hide');
}

/** `admin: { hidden: hideFromAdmin('blogInner') }` */
export const hideFromAdmin =
  (resource: ResourceKey) =>
  ({ user }: { user?: unknown }): boolean =>
    isHidden(user as Person, resource);

/**
 * Access for reading something the public may read (blog articles, service pages, media, the page contents): anyone who
 * is not signed in may (the website and the public API), and a signed-in user or guest only when their Read tick allows.
 */
export const publicRead =
  (resource: ResourceKey): Access =>
  ({ req }) =>
    req.user ? can(req.user, resource, 'read') : true;
