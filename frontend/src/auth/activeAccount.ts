import {
  EventType,
  type AuthenticationResult,
  type EventMessage,
  type IPublicClientApplication,
} from '@azure/msal-browser';

function isAuthenticationResult(payload: unknown): payload is AuthenticationResult {
  return typeof payload === 'object' && payload !== null && 'account' in payload;
}

/** Sets the first cached account as active when none is active yet. */
export function initialiseActiveAccount(instance: IPublicClientApplication): void {
  if (instance.getActiveAccount()) {
    return;
  }
  const accounts = instance.getAllAccounts();
  if (accounts.length > 0) {
    instance.setActiveAccount(accounts[0]);
  }
}

/** Sets the active account from a successful redirect result. */
export function applyRedirectResult(
  instance: IPublicClientApplication,
  result: AuthenticationResult | null,
): void {
  if (result?.account) {
    instance.setActiveAccount(result.account);
  }
}

/**
 * Keeps the active account in sync with successful logins only.
 * Failure events never change the active account.
 */
export function registerActiveAccountSync(instance: IPublicClientApplication): () => void {
  const callbackId = instance.addEventCallback((message: EventMessage) => {
    if (message.eventType === EventType.LOGIN_SUCCESS && isAuthenticationResult(message.payload)) {