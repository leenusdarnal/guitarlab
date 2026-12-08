import { describe, expect, it } from 'vitest';
import { isAuthorizedControlPanelAdmin } from './control-panel-access';

describe('Control Panel administrator authorization', () => {
  const verifiedAdmin = { email: 'Admin@Example.com', emailVerified: true };

  it('denies access when no administrator allowlist is configured', () => {
    expect(isAuthorizedControlPanelAdmin(verifiedAdmin, undefined)).toBe(false);
    expect(isAuthorizedControlPanelAdmin(verifiedAdmin, '')).toBe(false);
  });

  it('requires a verified email address', () => {
    expect(isAuthorizedControlPanelAdmin(
      { email: 'admin@example.com', emailVerified: false },
      'admin@example.com'
    )).toBe(false);
  });

  it('matches normalized exact email addresses', () => {
    expect(isAuthorizedControlPanelAdmin(
      verifiedAdmin,
      'other@example.com, admin@example.com'
    )).toBe(true);
    expect(isAuthorizedControlPanelAdmin(
      verifiedAdmin,
      'admin@example.com.attacker.test'
    )).toBe(false);
  });

  it('denies missing identities, empty emails and empty allowlist entries', () => {
    expect(isAuthorizedControlPanelAdmin(null, 'admin@example.com')).toBe(false);
    expect(isAuthorizedControlPanelAdmin(
      { email: '', emailVerified: true },
      'admin@example.com'
    )).toBe(false);
    expect(isAuthorizedControlPanelAdmin(verifiedAdmin, ', ,')).toBe(false);
  });
});
