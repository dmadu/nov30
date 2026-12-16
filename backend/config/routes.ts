/**
 * Every route is declared explicitly. Blueprints are off.
 */
export const routes = {
  'GET /api/health': { action: 'health/check' },
};
