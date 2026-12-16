/**
 * Environment access. This module and config/ are the only places allowed to
 * read process.env. Everything else reads settings through sails.config.
 */

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value.trim();
}

export function optionalEnv(name: string, defaultValue: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    return defaultValue;
  }
  return value.trim();
}

/**
 * Splits a comma-separated value into trimmed, non-empty, de-duplicated items.
 */
export function parseList(value: string): string[] {
  const items = value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  return Array.from(new Set(items));
}

export const DEFAULT_PORT = '1337';
export const DEFAULT_LOG_LEVEL = 'info';
export const DEFAULT_DIRECTLINE_ENDPOINT = 'https://directline.botframework.com/v3/directline';
export const DEFAULT_GRAPH_BASE_URL = 'https://graph.microsoft.com/v1.0';
export const DEFAULT_GRAPH_OBO_SCOPES = 'https://graph.microsoft.com/User.Read';
