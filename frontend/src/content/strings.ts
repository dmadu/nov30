/**
 * Centralised user-facing text for the RAD SPA.
 * Components must not hard-code user-facing strings; add them here instead.
 */
export const strings = {
  app: {
    title: 'RAD',
  },
  home: {
    title: 'Welcome to RAD',
    intro: 'Sign in with your UTS account to continue.',
    signIn: 'Sign in',
  },
  auth: {
    signingIn: 'Signing you in…',
    signOut: 'Sign out',
    signInFailed: 'We could not sign you in. Please try again.',
    sessionExpired: 'Your session has expired. Please sign in again.',
    forbidden: 'You do not have access to this page.',
  },
  dashboard: {
    title: 'Dashboard',
    welcome: (name: string): string => `Welcome, ${name}`,
    loading: 'Loading your dashboard…',
    loadFailed: 'We could not load your dashboard. Please try again.',
  },
  errors: {
    generic: 'Something went wrong. Please try again.',
  },
  chat: {
    openButtonLabel: 'Open Copilot chat',
    closeButtonLabel: 'Close Copilot chat',
    panelTitle: 'Copilot chat',
    panelPlaceholder: 'Copilot chat will appear here.',
  },
} as const;

export type Strings = typeof strings;

export default strings;
