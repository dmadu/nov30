/**
 * Single source of all user-facing text in the RAD SPA.
 * Components must not contain literal UI strings.
 */
export const strings = {
  app: {
    title: 'RAD',
    fullTitle: 'Research Assistant Dashboard',
    loading: 'Loading…',
    skipToContent: 'Skip to main content',
  },
  home: {
    title: 'Welcome to RAD',
    intro:
      'RAD brings together your news sources, tools and knowledge base in one place. Sign in with your UTS account to continue.',
    loginButton: 'Log in',
    loginAriaLabel: 'Log in with your UTS account',
    signingIn: 'Checking your sign-in…',
  },
  dashboard: {
    title: 'Dashboard',
    placeholder: 'Your dashboard is coming soon.',
  },
  auth: {
    configLoadError: 'We could not load the sign-in configuration. Please try again later.',
    signInFailed: 'Sign-in did not complete. Please try again.',
    signInCancelled: 'Sign-in was cancelled.',
    sessionExpired: 'Your session has expired. Please sign in again.',
    retry: 'Try again',
    signOut: 'Sign out',
  },
  errors: {
    generic: 'Something went wrong. Please try again.',
    notFound: 'The page you are looking for could not be found.',
  },
} as const;

export type Strings = typeof strings;

export default strings;
