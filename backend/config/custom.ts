import {
  DEFAULT_DIRECTLINE_ENDPOINT,
  DEFAULT_GRAPH_BASE_URL,
  DEFAULT_GRAPH_OBO_SCOPES,
  DEFAULT_LOG_LEVEL,
  DEFAULT_PORT,
  optionalEnv,
  parseList,
  requireEnv,
} from '../lib/env';

/**
 * Env-backed settings, exposed as sails.config.custom.
 */
export interface CustomConfig {
  port: number;
  nodeEnv: string;
  logLevel: string;
  entra: {
    tenantId: string;
    apiClientId: string;
    apiAudience: string[];
    clientSecret: string;
    spaClientId: string;
    apiScope: string;
  };
  directLine: {
    secret: string;
    endpoint: string;
  };
  graph: {
    baseUrl: string;
    /** Default scopes for the on-behalf-of exchange (GRAPH_OBO_SCOPES). */
    oboScopes: string[];
  };
  auth: {
    roleRequirements: Record<string, string[]>;
  };
}

const oboScopes = parseList(optionalEnv('GRAPH_OBO_SCOPES', DEFAULT_GRAPH_OBO_SCOPES));

export const custom: CustomConfig = {
  port: Number.parseInt(optionalEnv('PORT', DEFAULT_PORT), 10),
  nodeEnv: optionalEnv('NODE_ENV', 'development'),
  logLevel: optionalEnv('LOG_LEVEL', DEFAULT_LOG_LEVEL),
  entra: {
    tenantId: requireEnv('ENTRA_TENANT_ID'),
    apiClientId: requireEnv('ENTRA_API_CLIENT_ID'),
    apiAudience: parseList(requireEnv('ENTRA_API_AUDIENCE')),
    clientSecret: requireEnv('ENTRA_CLIENT_SECRET'),
    spaClientId: requireEnv('ENTRA_SPA_CLIENT_ID'),
    apiScope: requireEnv('ENTRA_API_SCOPE'),
  },
  directLine: {
    secret: requireEnv('DIRECTLINE_SECRET'),
    endpoint: optionalEnv('DIRECTLINE_ENDPOINT', DEFAULT_DIRECTLINE_ENDPOINT),
  },
  graph: {
    baseUrl: optionalEnv('GRAPH_BASE_URL', DEFAULT_GRAPH_BASE_URL),
    oboScopes: oboScopes.length > 0 ? oboScopes : [DEFAULT_GRAPH_OBO_SCOPES],
  },
  auth: {
    roleRequirements: {},
  },
};
