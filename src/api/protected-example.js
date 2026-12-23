import { hasRole } from '../auth/roles.js';
// Framework-agnostic protected handler example (wrap in Next.js route handler).
export async function protectedHandler({ user, profile, requiredRole = 'member' }) {
  if (!user) return { status: 401, body: { error: 'unauthorized' } };
  if (!hasRole(profile?.role, requiredRole)) return { status: 403, body: { error: 'forbidden' } };
  return { status: 200, body: { ok: true, userId: user.id, role: profile.role } };
}
export async function logSecurityEvent(admin, { userId, event, ip, metadata = {} }) {
  return admin.from('security_events').insert({ user_id: userId, event, ip, metadata });
}
