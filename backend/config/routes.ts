/**
 * Route Mappings
 *
 * Every route is declared explicitly. Blueprints are disabled.
 * All /api routes must stay above the SPA routes.
 */
export const routes = {
  // ---------------------------------------------------------------------------
  // API routes
  // ---------------------------------------------------------------------------
  'GET /api/health': { action: 'health/get' },
  'GET /api/client-config': { action: 'client-config/get' },
  'GET /api/dashboard': { action: 'dashboard/get' },
  'GET /api/projects': { action: 'projects/list' },
  'GET /api/projects/:id': { action: 'projects/get' },

  // ---------------------------------------------------------------------------
  // SPA routes (must remain below all /api routes)
  // ---------------------------------------------------------------------------
  'GET /': { action: 'spa/serve-index' },
  'GET /dashboard': { action: 'spa/serve-index' },
};
