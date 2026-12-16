import {
  EventType,
  InteractionType,
  type AuthenticationResult,
  type EventMessage,
  type IPublicClientApplication,
} from '@azure/msal-browser';
import { toAuthError } from './authError';
import type { AuthErrorStore } from './authErrorStore';

/**
 * Applies a single MSAL event to the auth error store.
 * Failure events store a sanitised error; success events clear it.
 * This function never touches the active account.
 */
export function handleAuthEvent(message: EventMessage, store: AuthErrorStore): void {
  switch (message.eventType) {
    case EventType.LOGIN_FAILURE:
      store.set(toAuthError(message.error));
      break;
    case EventType.ACQUIRE_TOKEN_FAILURE:
      // Only interactive redirect failures belong to the sign-in flow; silent
      // token refresh failures are handled elsewhere.
      if (message.interactionType === InteractionType.Redirect) {
        store.set(toAuthError(message.error));
      }
      break;
    case EventType.LOGIN_SUCCESS:
      store.clear();
      break;
    case EventType.ACQUIRE_TOKEN_SUCCESS:
      if (message.interactionType === InteractionType.Redirect) {
        store.clear();
      }
      break;
    default:
      break;
  }
}

/**
 * Registers the MSAL event callback that captures sign-in failures.
 * Returns a function that removes the callback.
 */
export function registerAuthErrorCapture(
  instance: IPublicClientApplication,
  store: AuthErrorStore,
): () => void {
  const callbackId = instance.addEventCallback((message: EventMessage) => {
    handleAuthEvent(message, store);
  });
  return () => {
    if (callbackId) {
      instance.removeEventCallback(callbackId);
    }
  };
}

/**
 * Calls handleRedirectPromise and never rejects. A rejection (for example
 * user_cancelled) is stored in the auth error store instead of crashing the
 * app or replacing it with the bootstrap error screen.
 */
export async function handleRedirectSafely(
  instance: IPublicClientApplication,
  store: AuthErrorStore,
): Promise<AuthenticationResult | null> {
  try {
    const result = await instance.handleRedirectPromise();
    if (result) {
      store.clear();
    }
    return result;
  } catch (error: unknown) {
    store.set(toAuthError(error));
    return null;
  }
}
