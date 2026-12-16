import type { AuthenticationResult, IPublicClientApplication } from '@azure/msal-browser';

export type ActiveAccountClient = Pick<
  IPublicClientApplication,
  'getActiveAccount' | 'getAllAccounts' | 'setActiveAccount'
>;

/**
 * Sets the active account after handleRedirectPromise:
 * - the account from the redirect result, if any;
 * - otherwise, when no account is active, the first cached account.
 */
export function selectActiveAccount(
  instance: ActiveAccountClient,
  redirectResult: AuthenticationResult | null,
): void {
  if (redirectResult?.account) {
    instance.setActiveAccount(redirectResult.account);
    return;
  }

  if (!instance.getActiveAccount()) {
    const accounts = instance.getAllAccounts();
    const first = accounts[0];
    if (first) {
      instance.setActiveAccount(first);
    }
  }
}
