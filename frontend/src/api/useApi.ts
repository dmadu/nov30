import { useMemo } from 'react';
import { useMsal } from '@azure/msal-react';
import { useAuthConfig } from '../auth/AuthConfigContext';
import { useLoginRequest } from '../auth/useLoginRequest';
import { createApiClient, type ApiClient } from './client';

/**
 * Returns `get` and `post` bound to the current MSAL instance and the
 * auth configuration from AuthConfigContext. The client is memoised.
 */
export function useApi(): ApiClient {
  const { instance } = useMsal();
  const config = useAuthConfig();
  const loginRequest = useLoginRequest();
  const { apiScope, apiBaseUrl } = config;

  return useMemo(
    () => createApiClient({ msalInstance: instance, apiScope, apiBaseUrl, loginRequest }),
    [instance, apiScope, apiBaseUrl, loginRequest],
  );
}
