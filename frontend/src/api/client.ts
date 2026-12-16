/**
 * Shared RAD API client.
 *
 * Every request silently acquires an Entra access token through MSAL and
 * sends it as `Authorization: Bearer <token>` with `credentials: 'omit'`.
 * The client never reads or writes cookies, sessionStorage auth state or
 * server session state. Access tokens and the Authorization header are
 * never logged.
 */
import {
  InteractionRequiredAuthError,
  type AccountInfo,
  type IPublicClientApplication,
  type RedirectRequest,
} from '@azure/msal-browser';
import { getActiveAccount } from '../auth/activeAccount';
import { API_ERROR_CODES, type ApiErrorBody, type ApiErrorCode, type ClientConfig } from './types';

export type { ApiErrorBody, ApiErrorCode } from './types';

/** Typed error thrown for every failed API call. */
export class ApiError extends Error {
  public readonly status: number;
  public readonly code: ApiErrorCode;

  constructor(status: number, code: ApiErrorCode, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError;
}

export interface ApiClientOptions {
  msalInstance: IPublicClientApplication;
  apiScope: string;
  apiBaseUrl: string;
  /** Login request reused from the app's existing login flow. */
  loginRequest: RedirectRequest;
  /** Account resolver; defaults to the shared helper in auth/activeAccount.ts. */
  resolveAccount?: (instance: IPublicClientApplication) => AccountInfo | null;
  /** Injectable fetch, defaults to globalThis.fetch. */
  fetchImpl?: typeof fetch;
}

export interface ApiClient {
  get<T>(path: string): Promise<T>;
  post<T, B = unknown>(path: string, body?: B): Promise<T>;
}

const FALLBACK_CODE_BY_STATUS: Readonly<Record<number, ApiErrorCode>> = {
  400: 'bad_request',
  401: 'unauthorized',
  403: 'forbidden',
  404: 'not_found',
  502: 'upstream_error',
};

function fallbackCode(status: number): ApiErrorCode {
  return FALLBACK_CODE_BY_STATUS[status] ?? 'server_error';
}

function fallbackMessage(status: number): string {
  return `Request failed with status ${status}`;
}

function isApiErrorCode(value: unknown): value is ApiErrorCode {
  return typeof value === 'string' && (API_ERROR_CODES as readonly string[]).includes(value);
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  if (typeof value !== 'object' || value === null) return false;
  const error = (value as { error?: unknown }).error;
  if (typeof error !== 'object' || error === null) return false;
  const { code, message } = error as { code?: unknown; message?: unknown };
  return isApiErrorCode(code) && typeof message === 'string';
}

function safeJsonParse(text: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return { ok: false };
  }
}

/** Joins the API base URL and a request path without doubling slashes or the base. */
export function buildApiUrl(apiBaseUrl: string, path: string): string {
  const base = apiBaseUrl.replace(/\/+$/, '');
  const normalisedPath = path.startsWith('/') ? path : `/${path}`;
  if (base !== '' && (normalisedPath === base || normalisedPath.startsWith(`${base}/`) || normalisedPath.startsWith(`${base}?`))) {
    return normalisedPath;
  }
  return `${base}${normalisedPath}`;
}

async function parseErrorResponse(response: Response): Promise<ApiError> {
  const status = response.status;
  let text = '';
  try {
    text = await response.text();
  } catch {
    return new ApiError(status, fallbackCode(status), fallbackMessage(status));
  }
  const parsed = text ? safeJsonParse(text) : { ok: false as const };
  if (parsed.ok && isApiErrorBody(parsed.value)) {
    return new ApiError(status, parsed.value.error.code, parsed.value.error.message);
  }
  return new ApiError(status, fallbackCode(status), fallbackMessage(status));
}

async function parseSuccessResponse<T>(response: Response): Promise<T> {
  const text = await response.text();
  if (text === '') {
    return undefined as T;
  }
  const parsed = safeJsonParse(text);
  if (!parsed.ok) {
    throw new ApiError(response.status, 'server_error', 'Response body was not valid JSON');
  }
  return parsed.value as T;
}

/**
 * Creates a RAD API client bound to an MSAL instance and the auth configuration.
 * Core request logic lives here (non-hook) so it is directly testable.
 */
export function createApiClient(options: ApiClientOptions): ApiClient {
  const { msalInstance, apiScope, apiBaseUrl, loginRequest } = options;
  const resolveAccount = options.resolveAccount ?? getActiveAccount;
  let redirectInFlight: Promise<void> | null = null;

  async function redirectToLogin(): Promise<never> {
    if (!redirectInFlight) {
      redirectInFlight = msalInstance.loginRedirect(loginRequest).finally(() => {
        redirectInFlight = null;
      });
    }
    try {
      await redirectInFlight;
    } catch {
      // Redirect errors are surfaced by the existing auth error capture.
    }
    throw new ApiError(401, 'unauthorized', 'Sign-in required; redirecting to login');
  }

  async function acquireAccessToken(): Promise<string> {
    const account = resolveAccount(msalInstance);
    if (!account) {
      return redirectToLogin();
    }
    try {
      const result = await msalInstance.acquireTokenSilent({ scopes: [apiScope], account });
      if (!result.accessToken) {
        return redirectToLogin();
      }
      return result.accessToken;
    } catch (error: unknown) {
      if (error instanceof InteractionRequiredAuthError) {
        return redirectToLogin();
      }
      throw new ApiError(401, 'unauthorized', 'Unable to acquire access token');
    }
  }

  async function request<T>(method: 'GET' | 'POST', path: string, body?: unknown, hasBody = false): Promise<T> {
    const accessToken = await acquireAccessToken();
    const headers: Record<string, string> = {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`,
    };
    const init: RequestInit = {
      method,
      headers,
      credentials: 'omit',
    };
    if (hasBody) {
      headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(body ?? {});
    }

    const fetchImpl = options.fetchImpl ?? globalThis.fetch;
    let response: Response;
    try {
      response = await fetchImpl(buildApiUrl(apiBaseUrl, path), init);
    } catch {
      throw new ApiError(0, 'server_error', 'Network request failed');
    }

    if (!response.ok) {
      throw await parseErrorResponse(response);
    }
    return parseSuccessResponse<T>(response);
  }

  return {
    get<T>(path: string): Promise<T> {
      return request<T>('GET', path);
    },
    post<T, B = unknown>(path: string, body?: B): Promise<T> {
      return request<T>('POST', path, body, true);
    },
  };
}

/**
 * Fetches the public client configuration (no token; endpoint is public).
 * Uses credentials: 'omit' like every other call.
 */
export async function fetchClientConfig(
  url = '/api/client-config',
  fetchImpl: typeof fetch = globalThis.fetch,
): Promise<ClientConfig> {
  let response: Response;
  try {
    response = await fetchImpl(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      credentials: 'omit',
    });
  } catch {
    throw new ApiError(0, 'server_error', 'Network request failed');
  }
  if (!response.ok) {
    throw await parseErrorResponse(response);
  }
  return parseSuccessResponse<ClientConfig>(response);
}
