import { PublicClientApplication } from '@azure/msal-browser';
import type { Configuration, RedirectRequest } from '@azure/msal-browser';
import type { ClientConfig } from '../api/types';

/**
 * Public Entra settings the SPA needs to sign users in.
 * Mirrors the relevant subset of the backend ClientConfig contract.
 */
export type AuthConfig = Pick<ClientConfig, 'tenantId' | 'spaClientId' | 'apiScope'>;

/** Relative path of the public, unauthenticated client configuration endpoint. */
export const CLIENT_CONFIG_PATH = '/api/client-config';

/** Base URL of the Entra ID authority; the tenant ID is appended. */
export const ENTRA_AUTHORITY_BASE = 'https://login.microsoftonline.com';

export type AuthConfigErrorReason = 'network_error' | 'http_error' | 'invalid_payload';

/**
 * Typed error raised when the auth configuration cannot be resolved.
 * The message is technical and intended for diagnostics only; user-facing
 * text comes from content/strings.ts.
 */
export class AuthConfigError extends Error {
  public readonly reason: AuthConfigErrorReason;
  public readonly status: number | undefined;

  constructor(reason: AuthConfigErrorReason, message: string, status?: number) {
    super(message);
    this.name = 'AuthConfigError';
    this.reason = reason;
    this.status = status;
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Reads the build-time Vite env values. Returns null unless all three are non-empty.
 */
export function readEnvAuthConfig(): AuthConfig | null {
  const tenantId = import.meta.env.VITE_ENTRA_TENANT_ID;
  const spaClientId = import.meta.env.VITE_ENTRA_SPA_CLIENT_ID;
  const apiScope = import.meta.env.VITE_ENTRA_API_SCOPE;

  if (isNonEmptyString(tenantId) && isNonEmptyString(spaClientId) && isNonEmptyString(apiScope)) {
    return {
      tenantId: tenantId.trim(),
      spaClientId: spaClientId.trim(),
      apiScope: apiScope.trim(),
    };
  }
  return null;
}

/**
 * Validates an unknown client-config payload and narrows it to AuthConfig.
 * Throws AuthConfigError('invalid_payload') when any field is missing or empty.
 */
export function parseClientConfig(payload: unknown): AuthConfig {
  if (!isRecord(payload)) {
    throw new AuthConfigError('invalid_payload', 'Client configuration payload is not an object.');
  }
  const { tenantId, spaClientId, apiScope } = payload;
  const missing: string[] = [];
  if (!isNonEmptyString(tenantId)) missing.push('tenantId');
  if (!isNonEmptyString(spaClientId)) missing.push('spaClientId');
  if (!isNonEmptyString(apiScope)) missing.push('apiScope');

  if (missing.length > 0 || !isNonEmptyString(tenantId) || !isNonEmptyString(spaClientId) || !isNonEmptyString(apiScope)) {
    throw new AuthConfigError(
      'invalid_payload',
      `Client configuration is missing required fields: ${missing.join(', ')}.`,
    );
  }

  return {
    tenantId: tenantId.trim(),
    spaClientId: spaClientId.trim(),
    apiScope: apiScope.trim(),
  };
}

/**
 * Fetches GET /api/client-config without any Authorization header.
 */
export async function fetchClientConfig(): Promise<AuthConfig> {
  let response: Response;
  try {
    response = await fetch(CLIENT_CONFIG_PATH, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      credentials: 'same-origin',
    });
  } catch {
    throw new AuthConfigError('network_error', 'Unable to reach the client configuration endpoint.');
  }

  if (!response.ok) {
    throw new AuthConfigError(
      'http_error',
      `Client configuration request failed with status ${response.status}.`,
      response.status,
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new AuthConfigError('invalid_payload', 'Client configuration response is not valid JSON.');
  }

  return parseClientConfig(payload);
}

/**
 * Resolves the auth configuration: Vite env values when all three are set,
 * otherwise the public /api/client-config endpoint. Never falls back to
 * hard-coded tenant or client values.
 */
export async function resolveAuthConfig(): Promise<AuthConfig> {
  const fromEnv = readEnvAuthConfig();
  if (fromEnv) {
    return fromEnv;
  }
  return fetchClientConfig();
}

/**
 * Builds the MSAL configuration. Logout, token refresh, cache location and
 * session timeout intentionally stay at MSAL defaults.
 */
export function buildMsalConfiguration(config: AuthConfig): Configuration {
  return {
    auth: {
      clientId: config.spaClientId,
      authority: `${ENTRA_AUTHORITY_BASE}/${config.tenantId}`,
      redirectUri: window.location.origin,
    },
  };
}

/**
 * Creates the PublicClientApplication. Used with the redirect flow, which
 * applies Authorization Code + PKCE by default in msal-browser 3.
 */
export function createMsalInstance(config: AuthConfig): PublicClientApplication {
  return new PublicClientApplication(buildMsalConfiguration(config));
}

/**
 * Login request for loginRedirect. Includes the RAD API scope so an access
 * token for the RAD API is obtained when sign-in completes.
 */
export function buildLoginRequest(config: AuthConfig): RedirectRequest {
  return {
    scopes: [config.apiScope],
  };
}
