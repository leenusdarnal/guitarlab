import { describe, expect, it } from 'vitest';
import { resolveControlPanelCmsContext } from './route-context';

function database(options: { user?: unknown; roles?: unknown[] } = {}) {
  const value = {
    prepare() {
      return {
        bind() {
          return {
            first: async () => options.user ?? {
              id: 'user-1', name: 'Ada', email: 'ada@example.com', emailVerified: 1
            },
            all: async () => ({ results: options.roles ?? [] })
          };
        }
      };
    }
  } as unknown as D1Database;
  return value;
}

const locals = {
  authUser: {
    id: 'user-1', name: 'Ada', email: 'ada@example.com', emailVerified: true
  },
  authSession: {
    id: 'session-1', userId: 'user-1', expiresAt: new Date('2099-01-01T00:00:00.000Z')
  }
} as App.Locals;

describe('Control Panel CMS route context', () => {
  it('requires both dedicated identity and CMS databases for CMS operations', async () => {
    await expect(resolveControlPanelCmsContext(locals, {
      AUTH_DB: database(),
      CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST: 'ada@example.com'
    })).rejects.toMatchObject({ status: 503 });

    await expect(resolveControlPanelCmsContext(locals, {
      CURRICULUM_CMS_DB: database()
    })).rejects.toMatchObject({ status: 503 });
  });

  it('allows an ordinary user with a persisted role and both databases', async () => {
    const authDatabase = database();
    const cmsDatabase = database({
      roles: [{
        targetUserId: 'user-1', role: 'editor', action: 'grant', createdAt: 100, sequence: 1
      }]
    });
    await expect(resolveControlPanelCmsContext(locals, {
      AUTH_DB: authDatabase,
      CURRICULUM_CMS_DB: cmsDatabase,
      CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST: 'bootstrap@example.com'
    })).resolves.toMatchObject({
      database: cmsDatabase,
      access: { isSuperAdmin: false, roles: new Set(['editor']) }
    });
  });

  it('denies users without active roles even if they can load the shared layout', async () => {
    const authDatabase = database();
    const cmsDatabase = database();
    await expect(resolveControlPanelCmsContext(locals, {
      AUTH_DB: authDatabase,
      CURRICULUM_CMS_DB: cmsDatabase,
      CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST: 'bootstrap@example.com'
    })).rejects.toMatchObject({ status: 404 });
  });
});
