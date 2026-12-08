import { describe, expect, it } from 'vitest';
import { isAuthorizedInstructor } from './instructor-access';

describe('instructor authorization', () => {
  const verifiedInstructor = { email: 'Teacher@Example.com', emailVerified: true };

  it('denies access by default when no allowlist is configured', () => {
    expect(isAuthorizedInstructor(verifiedInstructor, undefined)).toBe(false);
    expect(isAuthorizedInstructor(verifiedInstructor, '')).toBe(false);
  });

  it('requires a verified email address', () => {
    expect(isAuthorizedInstructor(
      { email: 'teacher@example.com', emailVerified: false },
      'teacher@example.com'
    )).toBe(false);
  });

  it('matches normalized exact email addresses from a comma-separated allowlist', () => {
    expect(isAuthorizedInstructor(verifiedInstructor, 'other@example.com, teacher@example.com')).toBe(true);
    expect(isAuthorizedInstructor(verifiedInstructor, 'teacher@example.com.evil')).toBe(false);
  });

  it('denies empty, malformed and unrelated identities', () => {
    expect(isAuthorizedInstructor(null, 'teacher@example.com')).toBe(false);
    expect(isAuthorizedInstructor({ email: '', emailVerified: true }, 'teacher@example.com')).toBe(false);
    expect(isAuthorizedInstructor({ email: 'learner@example.com', emailVerified: true }, 'teacher@example.com')).toBe(false);
    expect(isAuthorizedInstructor(verifiedInstructor, ', ,')).toBe(false);
  });
});
