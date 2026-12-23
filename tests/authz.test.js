import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasRole, assertCanChangeRole, isSessionValid } from '../src/auth/roles.js';
import { protectedHandler } from '../src/api/protected-example.js';
test('role hierarchy', () => { assert.equal(hasRole('ceo','admin'), true); assert.equal(hasRole('member','admin'), false); assert.equal(hasRole(undefined,'member'), false); });
test('no self-grant admin', () => { assert.throws(() => assertCanChangeRole({actorId:'1',actorRole:'ceo',targetId:'1',targetRole:'admin'}), /self-grant/); });
test('admin cannot grant admin, ceo can', () => {
  assert.throws(() => assertCanChangeRole({actorId:'a',actorRole:'admin',targetId:'b',targetRole:'admin'}));
  assert.equal(assertCanChangeRole({actorId:'a',actorRole:'ceo',targetId:'b',targetRole:'admin'}), true);
});
test('session expiry', () => { assert.equal(isSessionValid({user:{id:'x'},expires_at:2000000000}, 1000), true); assert.equal(isSessionValid({user:{id:'x'},expires_at:1}, 100000), false); });
test('protected handler 401/403/200', async () => {
  assert.equal((await protectedHandler({user:null,profile:null})).status, 401);
  assert.equal((await protectedHandler({user:{id:'x'},profile:{role:'member'},requiredRole:'admin'})).status, 403);
  assert.equal((await protectedHandler({user:{id:'x'},profile:{role:'ceo'},requiredRole:'admin'})).status, 200);
});
