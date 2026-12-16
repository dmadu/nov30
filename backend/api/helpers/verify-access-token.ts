import { jwtVerify, type JWTPayload } from 'jose';
import { getJwks } from '../../lib/jwks';
import { normaliseRoles } from '../../lib/roles';
import type { UserIdentity } from '../../types/domain';

interface Inputs {
  token: string;
}

interface Exits {
  success: (identity: UserIdentity) => unknown;
  invalid: () => unknown;
}

function claimString(payload: JWTPayload, name: string): string {
  const value = payload[name];
  return typeof value === 'string' ? value : '';
}

export = {
  friendlyName: 'Verify access token',
  description: 'Validate an Entra access token and map its claims to a UserIdentity.',
  inputs: {
    token: { type: 'string', required: true },
  },
  exits: {
    success: { description: 'Token valid.' },
    invalid: { description: 'Token missing, malformed, expired or not trusted.' },
  },
  fn: async function (inputs: Inputs, exits: Exits): Promise<unknown> {
    const { tenantId, apiAudiences } = sails.config.custom.entra;
    try {
      const { payload } = await jwtVerify(inputs.token, getJwks(tenantId), {
        algorithms: ['RS256'],
        issuer: `https://login.microsoftonline.com/${tenantId}/v2.0`,
        audience: apiAudiences,
        clockTolerance: 60,
      });
      const oid = claimString(payload, 'oid');
      if (!oid) {
        return exits.invalid();
      }
      const identity: UserIdentity = {
        oid,
        tid: claimString(payload, 'tid'),
        name: claimString(payload, 'name'),
        email:
          claimString(payload, 'preferred_username') ||
          claimString(payload, 'email') ||
          claimString(payload, 'upn'),
        roles: normaliseRoles(payload),
        rawToken: inputs.token,
      };
      return exits.success(identity);
    } catch {
      return exits.invalid();
    }
  },
};
