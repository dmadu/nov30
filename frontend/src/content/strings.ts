// All user-facing text lives here.
export const strings = {
  app: {
    name: 'RAD',
    loading: 'Loading…',
  },
  auth: {
    signIn: 'Sign in',
    signOut: 'Sign out',
    signingIn: 'Signing you in…',
    signInError: 'We could not sign you in. Please try again.',
    accessDenied: 'You do not have access to this page.',
    sessionExpired: 'Your session has expired. Please sign in again.',
  },
  home: {
    title: 'Welcome to RAD',
    intro: 'Sign in with your UTS account to continue.',
  },
  dashboard: {
    title: 'Dashboard',
    welcome: (name: string): string => `Welcome, ${name}`,
    loadError: 'We could not load your dashboard. Please try again.',
  },
  errors: {
    generic: 'Something went wrong. Please try again.',
    notFound: 'The page you are looking for does not exist.',
  },
  chat: {
    title: 'Copilot',
    openLabel: 'Open Copilot chat',
    closeLabel: 'Close Copilot chat',
    panelLabel: 'Copilot chat',
    loading: 'Loading chat…',
    connecting: 'Connecting to Copilot…',
    tokenError: 'We could not connect to Copilot. Please try again.',
    connectionDropped: 'The connection to Copilot was lost. Please try again.',
    retry: 'Retry',
    retryAriaLabel: 'Retry connecting to Copilot',
  },
} as const;

export default strings;
