# Security notes
Server-side authorization on every private endpoint; RLS as defense-in-depth; short session expiry + refresh via Supabase; log login/MFA/role-change events to security_events; alert on repeated failures (threat detection hook); never commit secrets; rotate service-role key if exposed.
