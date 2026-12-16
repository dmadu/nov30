import {
  EventType,
  type AccountInfo,
  type AuthenticationResult,
  type EventMessage,
  type IPublicClientApplication,
} from '@azure/msal-browser';

type AccountClient = Pick<
  IPublicClientApplication,
  'getActiveAccount' | 'setActiveAccount' | 'getAllAccounts'
>;

/**
 * Ensures an active account is set.
 * 1. A preferred account (e.g. from a redirect result) always wins.
 * 2. Otherwise an existing active account is kept.
 * 3. Otherwise the first existing signed-in account is used, if any.
 */
export function ensureActiveAccount(
  instance: AccountClient,
  preferred?: AccountInfo | null,
): AccountInfo | null {
  if (preferred) {
    instance.setActiveAccount(preferred);
    return preferred;
  }
  const current = instance.getActiveAccount();
  if (current) {
    return current;
  }
  const [first] = instance.getAllAccounts();
  if (first) {
    instance.setActiveAccount(first);
    return first;
  }
  return null;
}

function hasAccount(payload: unknown): payload is { account: AccountInfo } {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    'account' in payload &&
    typeof (payload as { account: unknown }).account === 'object' &&
    (payload as { account: unknown }).account !== null
  );
}

/**
 * Keeps the active account in sync with MSAL events (login, token
 * acquisition, logout). Returns the callback id, or null.
 */
export function registerActiveAccountEvents(
  instance: Pick<
    IPublicClientApplication,
    'addEventCallback' | 'getActiveAccount' | 'setActiveAccount' | 'getAllAccounts'
  >,
): string | null {
  return instance.addEventCallback((message: EventMessage) => {
    switch (message.eventType) {
      case EventType.LOGIN_SUCCESS:
      case EventType.ACQUIRE_TOKEN_SUCCESS:
      case EventType.SSO_SILENT_SUCCESS:
        if (hasAccount(message.payload)) {
          instance.setActiveAccount(message.payload.account);
        }
        break;
      case EventType.LOGOUT_SUCCESS:
      case EventType.ACCOUNT_REMOVED: {
        const active = instance.getActiveAccount();
        const stillPresent =
          active !== null &&
          instance.getAllAccounts().some((a) => a.homeAccountId === active.homeAccountId);
        if (!stillPresent) {
          instance.setActiveAccount(null);
          ensureActiveAccount(instance);
        }
        break;
      }
      default:
        break;
    }
  });
}

/**
 * Completes MSAL redirect handling and then sets the active account:
 * the redirect account if returned, else the existing active account,
 * else an existing signed-in account.
 */
export async function handleRedirectAndSetActiveAccount(
  instance: Pick<
    IPublicClientApplication,
    'handleRedirectPromise' | 'getActiveAccount' | 'setActiveAccount' | 'getAllAccounts'
  >,
): Promise<AuthenticationResult | null> {
  const result = await instance.handleRedirectPromise();
  ensureActiveAccount(instance, result?.account ?? null);
  return result;
}
