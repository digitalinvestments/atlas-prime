export const ROLES = { member: 1, admin: 2, ceo: 3 };
export function hasRole(userRole, required) {
  return (ROLES[userRole] ?? 0) >= (ROLES[required] ?? Infinity);
}
export function canGrantRole(actorRole, targetRole) {
  // Only CEO grants admin/ceo; admin may grant member only. No self-grant handled by caller check.
  if (actorRole === 'ceo') return true;
  if (actorRole === 'admin') return targetRole === 'member';
  return false;
}
export function assertCanChangeRole({ actorId, actorRole, targetId, targetRole }) {
  if (actorId === targetId && targetRole !== 'member') throw new Error('no self-grant of elevated role');
  if (!canGrantRole(actorRole, targetRole)) throw new Error('insufficient role to grant ' + targetRole);
  return true;
}
export function isSessionValid(session, now = Date.now()) {
  return Boolean(session?.user?.id && session.expires_at && session.expires_at * 1000 > now);
}
