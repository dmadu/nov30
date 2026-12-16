import { lazy } from 'react';
import type * as WebChat from 'botframework-webchat';

export type WebChatModule = typeof WebChat;
export type DirectLineInstance = ReturnType<WebChatModule['createDirectLine']>;

/** Mirrors botframework-directlinejs ConnectionStatus (not a direct dependency). */
export const ConnectionStatus = {
  Uninitialized: 0,
  Connecting: 1,
  Online: 2,
  ExpiredToken: 3,
  FailedToConnect: 4,
  Ended: 5,
} as const;

const FAILURE_STATUSES: ReadonlySet<number> = new Set<number>([
  ConnectionStatus.FailedToConnect,
  ConnectionStatus.ExpiredToken,
  ConnectionStatus.Ended,
]);

export function isFailureStatus(status: number): boolean {
  return FAILURE_STATUSES.has(status);
}

let modulePromise: Promise<WebChatModule> | null = null;

/** Dynamically imports Web Chat once, so it stays out of the initial bundle. */
export function loadWebChat(): Promise<WebChatModule> {
  if (!modulePromise) {
    modulePromise = import('botframework-webchat').catch((err: unknown) => {
      modulePromise = null;
      throw err;
    });
  }
  return modulePromise;
}

export const LazyReactWebChat = lazy(async () => {
  const mod = await loadWebChat();
  return { default: mod.ReactWebChat };
});
