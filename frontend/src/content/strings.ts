/**
 * All user-facing text for the RAD SPA lives in this file (see docs/ARCHITECTURE.md).
 * Components must never hard-code wording or show raw MSAL/HTTP codes as the primary message.
 */
export const strings = {
  app: {
    title: 'RAD',
    skipToContent: 'Skip to main content',
  },
  home: {
    title: 'Welcome to RAD',
    intro: 'Sign in with your UTS account to continue.',
    signIn: 'Sign in',
    signInAriaLabel: 'Sign in with your UTS account',
    signingIn: 'Signing you in…',
  },
  layout: {
    signOut: 'Sign out',
    signOutAriaLabel: 'Sign out of RAD',
    signedInAs: 'Signed in as',
    navigation: 'Main navigation',
    dashboardLink: 'Dashboard',
  },
  auth: {
    checking: 'Checking your sign-in…',
    loginFailed: 'We could not sign you in. Please try again.',
    popupBlocked: 'Your browser blocked the sign-in window. Please allow pop-ups and try again.',
    cancelled: 'Sign-in was cancelled.',
    sessionExpired: 'Your session has expired. Please sign in again.',
    genericError: 'Something went wrong while signing you in. Please try again.',
  },
  dashboard: {
    /** Template for the personalised welcome. `{name}` is replaced by formatDashboardWelcome. */
    welcomeTemplate: 'Welcome back, {name}!',
    genericWelcome: 'Welcome back!',
    intro: 'Here is your RAD dashboard.',
    loading: 'Loading your dashboard…',
    errorTitle: 'We could not load your dashboard',
    errorMessage: 'Something went wrong while loading your dashboard. Please refresh the page or try again later.',
  },
  chat: {
    open: 'Open Copilot chat',
    close: 'Close Copilot chat',
    loading: 'Starting Copilot…',
    error: 'Copilot is unavailable right now. Please try again later.',
  },
} as const;

export type Strings = typeof strings;

/**
 * Builds the personalised dashboard welcome. Falls back to the generic welcome
 * when the name is missing, empty or whitespace only.
 */
export function formatDashboardWelcome(name: string | null | undefined): string {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  if (trimmed.length === 0) {
    return strings.dashboard.genericWelcome;
  }
  return strings.dashboard.welcomeTemplate.replace('{name}', trimmed);
}
