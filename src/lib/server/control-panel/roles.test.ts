import { describe, expect, it } from 'vitest';
import {
  RoleResolutionError,
  resolveBootstrapSuperAdmin,
  resolveEffectiveRoles,
  type RoleEvent
} from './roles';

const event = (
  role: string,
  action: string,
  sequence: number,
  overrides: Partial<RoleEvent> = {}
): RoleEvent => ({
  targetUserId: 'user-1',
  role: role as RoleEvent['role'],
  action: action as RoleEvent['action'],
  createdAt: 100,
  sequence,
  ...overrides
});

describe('Control Panel effective role resolution', () => {
  it('resolves grants and revocations for only the requested user', () => {
    const roles = resolveEffectiveRoles([
      event('editor', 'grant', 1),
      event('instructor_reviewer', 'grant', 2, { targetUserId: 'user-2' }),
      event('read_only_auditor', 'grant', 3),
      event('editor', 'revoke', 4)
    ], 'user-1');

    expect([...roles]).toEqual(['read_only_auditor']);
  });

  it('uses stable event sequence when timestamps are identical', () => {
    const roles = resolveEffectiveRoles([
      event('editor', 'revoke', 2),
      event('editor', 'grant', 1)
    ], 'user-1');

    expect([...roles]).toEqual([]);
  });

  it('allows a later regrant after a revoke', () => {
    const roles = resolveEffectiveRoles([
      event('editor', 'grant', 1),
      event('editor', 'revoke', 2),
      event('editor', 'grant', 3)
    ], 'user-1');

    expect([...roles]).toEqual(['editor']);
  });

  it('does not let persisted Super Admin events grant bootstrap authority', () => {
    const roles = resolveEffectiveRoles([
      event('super_admin', 'grant', 1),
      event('editor', 'grant', 2)
    ], 'user-1');

    expect([...roles]).toEqual(['editor']);
  });

  it('treats repeated grants as idempotent', () => {
    const roles = resolveEffectiveRoles([
      event('editor', 'grant', 1),
      event('editor', 'grant', 2)
    ], 'user-1');

    expect([...roles]).toEqual(['editor']);
  });

  it('fails closed with a typed error for unknown roles or actions', () => {
    expect(() => resolveEffectiveRoles([
      event('owner', 'grant', 1)
    ], 'user-1')).toThrow(RoleResolutionError);

    expect(() => resolveEffectiveRoles([
      event('editor', 'assign', 1)
    ], 'user-1')).toThrow(RoleResolutionError);
  });

  it('fails closed for malformed event timestamps and sequence values', () => {
    expect(() => resolveEffectiveRoles([
      event('editor', 'grant', 1, { createdAt: Number.NaN })
    ], 'user-1')).toThrow(RoleResolutionError);

    expect(() => resolveEffectiveRoles([
      event('editor', 'grant', -1)
    ], 'user-1')).toThrow(RoleResolutionError);
  });
});

describe('Control Panel bootstrap Super Admin', () => {
  it('requires a verified exact email match in the configured allowlist', () => {
    expect(resolveBootstrapSuperAdmin(
      { email: ' Admin@Example.com ', emailVerified: true },
      'other@example.com,admin@example.com'
    )).toBe(true);
    expect(resolveBootstrapSuperAdmin(
      { email: 'admin@example.com.attacker.test', emailVerified: true },
      'admin@example.com'
    )).toBe(false);
    expect(resolveBootstrapSuperAdmin(
      { email: 'admin@example.com', emailVerified: false },
      'admin@example.com'
    )).toBe(false);
    expect(resolveBootstrapSuperAdmin(
      { email: 'admin@example.com', emailVerified: true },
      undefined
    )).toBe(false);
  });
});
