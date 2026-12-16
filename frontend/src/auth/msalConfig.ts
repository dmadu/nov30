import type { Configuration, RedirectRequest } from '@azure/msal-browser';

/** Public client configuration returned by GET /api/client-config. */
export interface ClientConfig {
  tenantId: string;
  spaClientId: string;
  apiScope: string;
  apiBaseUrl: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

export function parseClientConfig(value: unknown): ClientConfig {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Invalid client configuration');
  }
  const record = value as Record<string, unknown>;
  const { tenantId, spaClientId, apiScope, apiBaseUrl } = record;
  if (
    !isNonEmptyString(tenantId) ||
    !isNonEmptyString(spaClientId) ||
    !isNonEmptyString(apiScope) ||
    !isNonEmptyString(apiBaseUrl)
  ) {
    throw new Error('Invalid client configuration');
  }
  return { tenantId, spaClientId, apiScope, apiBaseUrl };
}

export async function fetchClientConfig(fetchFn: typeof fetch = fetch): Promise<ClientConfig> {
  const response = await fetchFn('/api/client-config', { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`Client configuration request failed with status ${response.status}`);
  }
  const body: unknown = await response.json();
  return parseClientConfig(body);
}

export function createMsalConfig(config: ClientConfig): Configuration {
  return {
    auth: {
      clientId: config.spaClientId,
      authority: `https://login.microsoftonline.com/${config.tenantId}`,
      redirectUri: window.location.origin,
      postLogoutRedirectUri: window.location.origin,
      navigateToLoginRequestUrl: true,
    },
    cache: {
      cacheLocation: 'sessionStorage',
      storeAuthStateInCookie: false,
    },
  };
}

export function createLoginRequest(config: ClientConfig): RedirectRequest {
  return {
    scopes: ['openid', 'profile', 'email', config.apiScope],
  };
}
