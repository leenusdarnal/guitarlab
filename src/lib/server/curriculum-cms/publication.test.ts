import { describe, expect, it } from 'vitest';
import {
  createGitHubAppJwt,
  validateGitHubAppPublicationConfig
} from './publication';

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function pem(bytes: Uint8Array): string {
  const encoded = toBase64(bytes);
  const lines = encoded.match(/.{1,64}/g) ?? [];
  return '-----BEGIN PRIVATE KEY-----\n' + lines.join('\n') + '\n-----END PRIVATE KEY-----';
}

function decodeSegment(value: string): Record<string, unknown> {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - normalized.length % 4) % 4);
  return JSON.parse(atob(padded)) as Record<string, unknown>;
}

describe('GitHub App release proposal authentication', () => {
  it('requires numeric app and installation IDs and a PKCS#8 private key', () => {
    expect(() => validateGitHubAppPublicationConfig({})).toThrow(/not configured/i);
    expect(() => validateGitHubAppPublicationConfig({
      appId: 'app-id',
      installationId: '123',
      privateKey: '-----BEGIN PRIVATE KEY-----\nabc\n-----END PRIVATE KEY-----'
    })).toThrow(/not configured/i);
    expect(() => validateGitHubAppPublicationConfig({
      appId: '123',
      installationId: '456',
      privateKey: '-----BEGIN RSA PRIVATE KEY-----\nabc\n-----END RSA PRIVATE KEY-----'
    })).toThrow(/not configured/i);
  });

  it('normalizes escaped PEM newlines without changing the private key', async () => {
    const generated = await crypto.subtle.generateKey({
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256'
    }, true, ['sign', 'verify']);
    const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', generated.privateKey));
    const key = pem(pkcs8);
    const config = validateGitHubAppPublicationConfig({
      appId: '123456',
      installationId: '654321',
      privateKey: key.replace(/\n/g, '\\n')
    });
    expect(config.privateKey).toBe(key);
  });

  it('creates a short-lived RS256 App JWT with the expected issuer and signature', async () => {
    const generated = await crypto.subtle.generateKey({
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256'
    }, true, ['sign', 'verify']);
    const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', generated.privateKey));
    const token = await createGitHubAppJwt({ appId: '123456', privateKey: pem(pkcs8) });
    const parts = token.split('.');
    expect(parts).toHaveLength(3);
    const header = decodeSegment(parts[0]!);
    const payload = decodeSegment(parts[1]!);
    expect(header).toEqual({ alg: 'RS256', typ: 'JWT' });
    expect(payload.iss).toBe('123456');
    expect(Number(payload.exp) - Number(payload.iat)).toBe(600);
    const signature = parts[2]!.replace(/-/g, '+').replace(/_/g, '/');
    const padded = signature + '='.repeat((4 - signature.length % 4) % 4);
    const signatureBytes = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
    const valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      generated.publicKey,
      signatureBytes,
      new TextEncoder().encode(parts[0] + '.' + parts[1])
    );
    expect(valid).toBe(true);
  });
});
