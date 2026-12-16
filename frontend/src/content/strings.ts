/**
 * All user-facing text for the RAD SPA.
 *
 * Architecture rule: components never hard-code user-facing text. Everything
 * visible to the user (labels, aria-labels, headings, errors) lives here.
 */
export const strings = {
  app: {
    title: 'RAD',
    skipToContent: 'Skip to main content',
    mainNavigationLabel: 'Main navigation',
    loading: 'Loading…',
    notFound: 'The page you are looking for could not be found.',
  },
  auth: {
    signIn: 'Sign in',
    signInAriaLabel: 'Sign in with your UTS account',
    signOut: 'Sign out',
    signOutAriaLabel: 'Sign out of RAD',
    signingIn: 'Signing you in…',
    signedInAs: (name: string): string => `Signed in as ${name}`,
    errors: {
      generic: 'We could not sign you in. Please try again.',
      popupBlocked: 'Your browser blocked the sign-in window. Please allow pop-ups and try again.',
      interactionRequired: 'Your session has expired. Please sign in again.',
      configUnavailable: 'Sign-in is temporarily unavailable. Please try again later.',
      forbidden: 'You do not have access to this area.',
    },
  },
  home: {
    title: 'Welcome to RAD',
    intro: 'Sign in with your UTS account to get started.',
  },
  dashboard: {
    title: 'Dashboard',
    loading: 'Loading your dashboard…',
    loadError: 'We could not load your dashboard. Please try again later.',
    welcome: (name: string): string => `Welcome, ${name}`,
    profileHeading: 'Your profile',
    nameLabel: 'Name',
    emailLabel: 'Email',
    rolesLabel: 'Roles',
    noRoles: 'No roles assigned',
    startWithIdea: {
      label: 'Start with an Idea',
      ariaLabel: 'Start with an Idea: open the Copilot chat and type your idea',
    },
  },
  chat: {
    title: 'Copilot',
    panelLabel: 'Copilot chat',
    toggleLabel: 'Copilot chat',
    toggleOpenText: 'Chat with Copilot',
    toggleCloseText: 'Hide chat',
    loading: 'Connecting to Copilot…',
    error: 'Copilot chat is unavailable right now. Please try again later.',
  },
} as const;

export type Strings = typeof strings;

export default strings;
