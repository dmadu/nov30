/**
 * All user-facing text for the SPA. Components must not inline user text.
 */
export const strings = {
  app: {
    name: 'RAD',
  },
  nav: {
    ariaLabel: 'Main navigation',
    home: 'Home',
    dashboard: 'Dashboard',
  },
  home: {
    title: 'Welcome to RAD',
    intro: 'Your hub for news, tools and knowledge across UTS.',
  },
  dashboard: {
    title: 'Dashboard',
    placeholder: 'Your dashboard will appear here.',
  },
  notFound: {
    title: 'Page not found',
    message: 'The page you are looking for does not exist.',
  },
  auth: {
    loading: 'Loading RAD…',
    configErrorTitle: 'Sign-in is unavailable',
    configErrorMessage:
      'We could not prepare UTS sign-in right now. Please refresh the page or try again later. If the problem continues, contact IT support.',
  },
} as const;

export type Strings = typeof strings;
