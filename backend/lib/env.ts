// The only backend module (with config/) allowed to read process.env.

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value.trim();
}

export function optionalEnv(name: string, defaultValue: string): string {
  const value = process.env[name];
  return value === undefined || value.trim() === '' ? defaultValue : value.trim();
}

export function parseList(value: string): string[] {
  return [...new Set(value.split(',').map((s) => s.trim()).filter((s) => s.length > 0))];
}

export interface CustomConfig {
  port: number;
  nodeEnv: string;
  logLevel: string;
  entraTenantId: string;
  entraApiClientId: string;
  entraApiAudience: string;
  entraApiAudiences: string[];
  entraSpaClientId: string;
  entraApiScope: string;
  entraClientSecret: string;
  directLineSecret: string;
  directLineEndpoint: string;
  graphBaseUrl: string;
  apiBaseUrl: string;
}

export function loadEnv(): CustomConfig {
  const entraApiAudience = requireEnv('ENTRA_API_AUDIENCE');
  const entraApiAudiences = parseList(entraApiAudience);
  if (entraApiAudiences.length === 0) {
    throw new Error('Missing required environment variable: ENTRA_API_AUDIENCE');
  }
  return {
    port: Number(optionalEnv('PORT', '1337')),
    nodeEnv: optionalEnv('NODE_ENV', 'development'),
    logLevel: optionalEnv('LOG_LEVEL', 'info'),
    entraTenantId: requireEnv('ENTRA_TENANT_ID'),
    entraApiClientId: requireEnv('ENTRA_API_CLIENT_ID'),
    entraApiAudience,
    entraApiAudiences,
    entraSpaClientId: requireEnv('ENTRA_SPA_CLIENT_ID'),
    entraApiScope: requireEnv('ENTRA_API_SCOPE'),
    entraClientSecret: optionalEnv('ENTRA_CLIENT_SECRET', ''),
    directLineSecret: optionalEnv('DIRECTLINE_SECRET', ''),
    directLineEndpoint: optionalEnv('DIRECTLINE_ENDPOINT', 'https://directline.botframework.com/v3/directline'),
    graphBaseUrl: optionalEnv('GRAPH_BASE_URL', 'https://graph.microsoft.com/v1.0'),
    apiBaseUrl: '/api',
  };
}
