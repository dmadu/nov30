/**
 * Environment access module.
 *
 * This is the ONLY module in the backend that reads `process.env`. Sails config
 * files (config/*.ts) call into it at config-load time and expose the values via
 * `sails.config.*`. It intentionally does not reference any Sails globals so it
 * can be unit-tested in isolation.
 */

export const DEFAULT_PORT = 1337;
export const DEFAULT_LOG_LEVEL = 'info';
export const DEFAULT_DIRECTLINE_ENDPOINT = 'https://directline.botframework.com/v3/directline';
export const DEFAULT_GRAPH_BASE_URL = 'https://graph.microsoft.com/v1.0';
export const DEFAULT_GRAPH_OBO_SCOPES: readonly string[] = ['https://graph.microsoft.com/User.Read'];

export const SAILS_LOG_LEVELS = ['silent', 'error', 'warn', 'debug', 'info', 'verbose', 'silly'] as const;
export type LogLevel = (typeof SAILS_LOG_LEVELS)[number];

/**
 * Reads a raw variable. Unset and empty (or whitespace-only) values are both
 * treated as "not provided".
 */
function readEnv(name: string): string | undefined {
  const raw = process.env[name];
  if (raw === undefined) {
    return undefined;
  }
  const trimmed = raw.trim();
  return trimmed === '' ? undefined : trimmed;
}

function missing(name: string): Error {
  return new Error(`Missing required environment variable: ${name}`);
}

/**
 * Returns the value of a required variable.
 * Throws `Error('Missing required environment variable: NAME')` when unset or empty.
 */
export function requireEnv(name: string): string {
  const value = readEnv(name);
  if (value === undefined) {
    throw missing(name);
  }
  return value;
}

/**
 * Returns the value of an optional variable, or the default when unset/empty.
 */
export function optionalEnv(name: string, defaultValue: string): string;
export function optionalEnv(name: string, defaultValue?: string): string | undefined;
export function optionalEnv(name: string, defaultValue?: string): string | undefined {
  const value = readEnv(name);
  return value === undefined ? defaultValue : value;
}

/**
 * Splits a comma-separated list into trimmed, non-empty entries.
 */
export function parseList(value: string | undefined): string[] {
  if (value === undefined) {
    return [];
  }
  return value
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);
}

/**
 * Required comma-list variable. A value that parses to an empty list is treated
 * as missing.
 */
export function requireListEnv(name: string): string[] {
  const list = parseList(readEnv(name));
  if (list.length === 0) {
    throw missing(name);
  }
  return list;
}

/**
 * Optional comma-list variable. Falls back to the default when unset or when it
 * parses to an empty list.
 */
export function optionalListEnv(name: string, defaultValue: readonly string[]): string[] {
  const list = parseList(readEnv(name));
  return list.length === 0 ? [...defaultValue] : list;
}

/**
 * Parses a port value, defaulting to 1337.
 */
export function parsePort(value: string | undefined): number {
  if (value === undefined || value.trim() === '') {
    return DEFAULT_PORT;
  }
  const port = Number(value.trim());
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid environment variable PORT: expected an integer between 0 and 65535`);
  }
  return port;
}

/**
 * Parses a Sails log level, defaulting to the Sails default ('info').
 */
export function parseLogLevel(value: string | undefined): LogLevel {
  if (value === undefined || value.trim() === '') {
    return DEFAULT_LOG_LEVEL;
  }
  const normalised = value.trim().toLowerCase();
  const match = SAILS_LOG_LEVELS.find((level) => level === normalised);
  if (!match) {
    throw new Error(
      `Invalid environment variable LOG_LEVEL: expected one of ${SAILS_LOG_LEVELS.join(', ')}`
    );
  }
  return match;
}

export function getPort(): number {
  return parsePort(optionalEnv('PORT'));
}

export function getLogLevel(): LogLevel {
  return parseLogLevel(optionalEnv('LOG_LEVEL'));
}

export interface AppEnv {
  port: number;
  nodeEnv: string | undefined;
  logLevel: LogLevel;
  entraTenantId: string;
  entraApiClientId: string;
  entraApiAudience: string[];
  entraClientSecret: string;
  entraSpaClientId: string;
  entraApiScope: string;
  directLineSecret: string;
  directLineEndpoint: string;
  graphBaseUrl: string;
  graphOboScopes: string[];
}

/**
 * Loads and validates every environment setting. Throws on the first missing
 * required variable, naming it.
 */
export function loadEnv(): AppEnv {
  return {
    port: getPort(),
    nodeEnv: optionalEnv('NODE_ENV'),
    logLevel: getLogLevel(),
    entraTenantId: requireEnv('ENTRA_TENANT_ID'),
    entraApiClientId: requireEnv('ENTRA_API_CLIENT_ID'),
    entraApiAudience: requireListEnv('ENTRA_API_AUDIENCE'),
    entraClientSecret: requireEnv('ENTRA_CLIENT_SECRET'),
    entraSpaClientId: requireEnv('ENTRA_SPA_CLIENT_ID'),
    entraApiScope: requireEnv('ENTRA_API_SCOPE'),
    directLineSecret: requireEnv('DIRECTLINE_SECRET'),
    directLineEndpoint: optionalEnv('DIRECTLINE_ENDPOINT', DEFAULT_DIRECTLINE_ENDPOINT),
    graphBaseUrl: optionalEnv('GRAPH_BASE_URL', DEFAULT_GRAPH_BASE_URL),
    graphOboScopes: optionalListEnv('GRAPH_OBO_SCOPES', DEFAULT_GRAPH_OBO_SCOPES),
  };
}
