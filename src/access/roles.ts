import type { Access, PayloadRequest } from 'payload';

// The three roles of the admin panel (the `Role` field of a user):
//   admin  everything, and the only role that manages users, roles, the access settings and MCP keys
//   user   an editor: what an admin switches on for "Users" in the access settings (by default what any signed-in
//          user could do before roles existed, so nobody loses anything when this ships)
//   guest  a viewer: what an admin switches on for "Guests" (by default nothing beyond what the public can read)
// A user with no role set (accounts made before roles) counts as a `user`.
export type Role = 'admin' | 'user' | 'guest';

type AnyUser = PayloadRequest['user'];

/** The role of whoever made the request, or null when nobody is signed in. An MCP API key acts as its owner. */
export function roleOf(user: AnyUser): Role | null {
  if (!user || user.collection !== 'users') return null;
  const role = (user as { Role?: string | null }).Role;
  return role === 'admin' ? 'admin' : role === 'guest' ? 'guest' : 'user';
}

export const isAdmin = (user: AnyUser): boolean => roleOf(user) === 'admin';

/** Access for things only an admin may do. */
export const adminOnly: Access = ({ req }) => isAdmin(req.user);
