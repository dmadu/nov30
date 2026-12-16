import { createRemoteJWKSet, type JWTVerifyGetKey } from 'jose';

// One cached remote JWKS per tenant. Exposed as an object method so tests can stub it with sinon.
const cache = new Map<string, JWTVerifyGetKey>();

export function jwksUrlFor(tenantId: string): URL {
  return new URL(`https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/discovery/v2.0/keys`);
}

export const jwks = {
  getKeySet(tenantId: string): JWTVerifyGetKey {
    let keySet = cache.get(tenantId);
    if (!keySet) {
      keySet = createRemoteJWKSet(jwksUrlFor(tenantId));
      cache.set(tenantId, keySet);
    }
    return keySet;
  },
  reset(): void {
    cache.clear();
  },
};
