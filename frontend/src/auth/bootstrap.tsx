import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PublicClientApplication } from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import App from '../App';
import type { ClientConfig } from '../api/types';
import { strings } from '../content/strings';
import { AuthConfigProvider } from './AuthConfigContext';
import { handleRedirectAndSetActiveAccount, registerActiveAccountEvents } from './activeAccount';
import { createMsalConfiguration } from './msalConfig';
import { UserProvider } from './UserContext';

async function fetchClientConfig(): Promise<ClientConfig> {
  const response = await fetch('/api/client-config', { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`client-config request failed with status ${response.status}`);
  }
  return (await response.json()) as ClientConfig;
}

function BootstrapError(): JSX.Element {
  return (
    <main role="alert">
      <h1>{strings.bootstrap.errorTitle}</h1>
      <p>{strings.bootstrap.errorMessage}</p>
    </main>
  );
}

export async function bootstrap(
  container: HTMLElement | null = document.getElementById('root'),
): Promise<void> {
  if (!container) {
    throw new Error('Root element not found');
  }
  const root = createRoot(container);

  try {
    const clientConfig = await fetchClientConfig();
    const instance = new PublicClientApplication(createMsalConfiguration(clientConfig));
    await instance.initialize();
    registerActiveAccountEvents(instance);
    await handleRedirectAndSetActiveAccount(instance);

    root.render(
      <StrictMode>
        <MsalProvider instance={instance}>
          <AuthConfigProvider value={clientConfig}>
            <UserProvider>
              <App />
            </UserProvider>
          </AuthConfigProvider>
        </MsalProvider>
      </StrictMode>,
    );
  } catch {
    root.render(
      <StrictMode>
        <BootstrapError />
      </StrictMode>,
    );
  }
}
