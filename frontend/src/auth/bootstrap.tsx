import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MsalProvider } from '@azure/msal-react';
import type { IPublicClientApplication } from '@azure/msal-browser';
import App from '../App';
import { strings } from '../content/strings';
import { buildLoginRequest, createMsalInstance, resolveAuthConfig } from './msalConfig';
import type { AuthConfig } from './msalConfig';
import { selectActiveAccount } from './activeAccount';
import { AuthConfigProvider } from './AuthConfigContext';
import { AuthBootstrapError } from './AuthBootstrapError';

export interface BootstrapDeps {
  resolveConfig?: () => Promise<AuthConfig>;
  createInstance?: (config: AuthConfig) => IPublicClientApplication;
}

/**
 * Resolves auth config, initialises MSAL, processes the redirect result and
 * renders the app inside MsalProvider. On failure renders a readable message.
 */
export async function bootstrap(container: HTMLElement, deps: BootstrapDeps = {}): Promise<Root> {
  const resolveConfig = deps.resolveConfig ?? resolveAuthConfig;
  const createInstance = deps.createInstance ?? createMsalInstance;
  const root = createRoot(container);

  root.render(
    <StrictMode>
      <p role="status" aria-live="polite" style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        {strings.auth.loading}
      </p>
    </StrictMode>,
  );

  try {
    const config = await resolveConfig();
    const instance = createInstance(config);
    await instance.initialize();
    const redirectResult = await instance.handleRedirectPromise();
    selectActiveAccount(instance, redirectResult);
    const loginRequest = buildLoginRequest(config);

    root.render(
      <StrictMode>
        <MsalProvider instance={instance}>
          <AuthConfigProvider value={{ loginRequest }}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </AuthConfigProvider>
        </MsalProvider>
      </StrictMode>,
    );
  } catch {
    root.render(
      <StrictMode>
        <AuthBootstrapError />
      </StrictMode>,
    );
  }

  return root;
}
