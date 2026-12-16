import {
  SignJWT,
  createLocalJWKSet,
  exportJWK,
  generateKeyPair,
  type JWK,
  type JWTPayload,
  type JWTVerifyGetKey,
  type KeyLike,
} from 'jose';

const KID = 'rad-test-key';

interface TestKeys {
  privateKey: KeyLike;
  jwk: JWK;
}

let keysPromise: Promise<TestKeys> | undefined;

function getKeys(): Promise<TestKeys> {
  if (!keysPromise) {
    keysPromise = (async () => {
      const { privateKey, publicKey } = await generateKeyPair('RS256');
      const jwk = await exportJWK(publicKey);
      return { privateKey, jwk: { ...jwk, kid: KID, alg: 'RS256', use: 'sig' } };
    })();
  }
  return keysPromise;
}

/** Local JWKS used to stub lib/jwks.ts getJwks. */
export async function getLocalJwks(): Promise<JWTVerifyGetKey> {
  const { jwk } = await getKeys();
  return createLocalJWKSet({ keys: [jwk] });
}

export interface SignOptions {
  tenantId: string;
  audience: string;
  issuer?: string;
  expiresIn?: string | number;
  privateKey?: KeyLike;
}

/** Signs an RS256 token shaped like an Entra v2 access token. */
export async function signTestToken(claims: JWTPayload, options: SignOptions): Promise<string> {
  const { privateKey } = await getKeys();
  return new SignJWT({ tid: options.tenantId, ...claims })
    .setProtectedHeader({ alg: 'RS256', kid: KID, typ: 'JWT' })
    .setIssuer(options.issuer ?? `https://login.microsoftonline.com/${options.tenantId}/v2.0`)
    .setAudience(options.audience)
    .setIssuedAt()
    .setNotBefore('0s')
    .setExpirationTime(options.expiresIn ?? '10m')
    .sign(options.privateKey ?? privateKey);
}
