import { createClient } from '@supabase/supabase-js';
export function browserClient(env = process.env) {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) throw new Error('missing Supabase public env');
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
export function serverClient(env = process.env) { // server only, never expose service role
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('missing Supabase server env');
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
}
export async function signUpEmail(supabase, email, password) { return supabase.auth.signUp({ email, password }); }
export async function signInEmail(supabase, email, password) { return supabase.auth.signInWithPassword({ email, password }); }
export async function signInGoogle(supabase, appUrl) {
  return supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${appUrl}/auth/callback` } });
}
export async function requestPasswordReset(supabase, email, appUrl) {
  return supabase.auth.resetPasswordForEmail(email, { redirectTo: `${appUrl}/auth/reset` });
}
// MFA TOTP (Supabase Auth MFA): enroll -> challenge -> verify
export async function enrollTotp(supabase) { return supabase.auth.mfa.enroll({ factorType: 'totp' }); }
export async function verifyTotp(supabase, factorId, code) {
  const { data: ch, error } = await supabase.auth.mfa.challenge({ factorId });
  if (error) throw error;
  return supabase.auth.mfa.verify({ factorId, challengeId: ch.id, code });
}
export async function requireUser(supabase, accessToken) { // server-side token validation
  const { data, error } = await supabase.auth.getUser(accessToken);
  if (error || !data.user) throw new Error('unauthorized');
  return data.user;
}
