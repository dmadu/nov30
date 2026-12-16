/**
 * Domain types shared across the backend. Mirrored in frontend/src/api/types.ts.
 */

/** Public configuration returned by GET /api/client-config. Contains no secrets. */
export interface ClientConfig {
  tenantId: string;
  spaClientId: string;
  apiScope: string;
  apiBaseUrl: '/api';
}
