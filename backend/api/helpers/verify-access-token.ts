import { jwtVerify, type JWTPayload } from 'jose';
import { jwks } from '../../lib/jwks';
import type { UserIdentity } from '../../types/domain';

function firstNonEmpty(...values: unknown[]): string {
  for (const v of values) {
    if (typeof v === 'string' && v.trim() !== '') {
      return v;
    }
  }
  return '';
}

function stringEntries(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && v !== '') : [];
}

function toIdentity(payload: JWTPayload, token: string): UserIdentity | null {
  if (typeof payload.oid !== 'string' || payload.oid === '') {
    return null;
  }
  return {
    oid: payload.oid,
    tid: typeof payload.tid === 'string' ? payload.tid : '',
    name: typeof payload.name === 'string' ? payload.name : '',
    email: firstNonEmpty(payload.preferred_username, payload.email, payload.upn),
    roles: [...new Set([...stringEntries(payload.roles), ...stringEntries(payload.groups)])],
    rawToken: token,
  };
}

export = {
  friendlyName: 'Verify access token',
  description: 'Verify an Entra access token with jose and map its claims to a UserIdentity.',
  inputs: {
    token: { type: 'string', required: true, description: 'Raw Bearer token.' },
  },
  exits: {
    success: { description: 'Token is valid.' },
    invalidToken: { description: 'Token is missing, malformed, expired or not trusted.' },
  },
  fn: async function (
    inputs: { token: string },
    exits: { success: (identity: UserIdentity) => void; invalidToken: () => void },
  ): Promise<void> {
    const { entraTenantId, entraApiAudiences } = sails.config.custom;
    let payload: JWTPayload;
    try {
      const result = await jwtVerify(inputs.token, jwks.getKeySet(entraTenantId), {
        algorithms: ['RS256'],
        issuer: `https://login.microsoftonline.com/${entraTenantId}/v2.0`,
        audience: entraApiAudiences,
        clockTolerance: 60,
      });
      payload = result.payload;
    } catch {
      // jose error details are intentionally discarded.
      return exits.invalidToken();
    }
    const identity = toIdentity(payload, inputs.token);
    if (!identity) {
      return exits.invalidToken();
    }
    return exits.success(identity);
  },
};
