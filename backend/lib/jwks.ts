import { createRemoteJWKSet, type JWTVerifyGetKey } from 'jose';

const cache = new Map<string, JWTVerifyGetKey>();

/**
 * Returns a cached remote JWKS for the Entra tenant. Stubbed in tests.
 */
export function getJwks(tenantId: string): JWTVerifyGetKey {
  let jwks = cache.get(tenantId);
  if (!jwks) {
    jwks = createRemoteJWKSet(
      new URL(`https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`),
    );
    cache.set(tenantId, jwks);
  }
  return jwks;
}
