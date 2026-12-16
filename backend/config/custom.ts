import { optionalEnv, requireEnv } from '../lib/env';
import type { CustomConfig, RoleRequirements } from '../types/sails';

const roleRequirements: RoleRequirements = {};

export const custom: CustomConfig = {
  port: Number(optionalEnv('PORT', '1337')),
  nodeEnv: optionalEnv('NODE_ENV', 'development'),
  logLevel: optionalEnv('LOG_LEVEL', 'info'),
  entra: {
    tenantId: requireEnv('ENTRA_TENANT_ID'),
    apiClientId: requireEnv('ENTRA_API_CLIENT_ID'),
    apiAudiences: requireEnv('ENTRA_API_AUDIENCE')
      .split(',')
      .map((a) => a.trim())
      .filter((a) => a.length > 0),
    clientSecret: requireEnv('ENTRA_CLIENT_SECRET'),
    spaClientId: requireEnv('ENTRA_SPA_CLIENT_ID'),
    apiScope: requireEnv('ENTRA_API_SCOPE'),
  },
  directLine: {
    secret: requireEnv('DIRECTLINE_SECRET'),
    endpoint: optionalEnv('DIRECTLINE_ENDPOINT', 'https://directline.botframework.com/v3/directline'),
  },
  graphBaseUrl: optionalEnv('GRAPH_BASE_URL', 'https://graph.microsoft.com/v1.0'),
  auth: {
    // Action identity -> required roles (any-of). Empty by default.
    roleRequirements,
  },
};
