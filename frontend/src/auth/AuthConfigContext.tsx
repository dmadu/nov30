import { createContext } from 'react';
import type { ReactNode } from 'react';
import type { RedirectRequest } from '@azure/msal-browser';

export interface AuthConfigContextValue {
  /** Login request resolved at bootstrap; includes the RAD API scope. */
  loginRequest: RedirectRequest;
}

export const AuthConfigContext = createContext<AuthConfigContextValue | null>(null);

interface AuthConfigProviderProps {
  value: AuthConfigContextValue;
  children: ReactNode;
}

export function AuthConfigProvider({ value, children }: AuthConfigProviderProps): JSX.Element {
  return <AuthConfigContext.Provider value={value}>{children}</AuthConfigContext.Provider>;
}
