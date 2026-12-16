/**
 * Custom configuration (sails.config.custom)
 *
 * Built from environment variables via lib/env.ts at config load. A missing
 * required variable throws 'Missing required environment variable: NAME', which
 * aborts the Sails lift.
 *
 * Never expose this object to clients directly; use the client-config action,
 * which picks only non-secret fields.
 */
import { loadEnv } from '../lib/env';

function buildCustomConfig(): CustomConfig {
  const env = loadEnv();

  return {
    runtime: {
      nodeEnv: env.nodeEnv,
      port: env.port,
      logLevel: env.logLevel,
    },
    entra: {
      tenantId: env.entraTenantId,
      apiClientId: env.entraApiClientId,
      apiAudience: env.entraApiAudience,
      clientSecret: env.entraClientSecret,
      spaClientId: env.entraSpaClientId,
      apiScope: env.entraApiScope,
    },
    directLine: {
      secret: env.directLineSecret,
      endpoint: env.directLineEndpoint,
    },
    graph: {
      baseUrl: env.graphBaseUrl,
      oboScopes: env.graphOboScopes,
    },
    auth: {
      roleRequirements: {},
    },
  };
}

module.exports.custom = buildCustomConfig();
