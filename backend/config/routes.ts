/**
 * Route Mappings
 *
 * Every API route is declared explicitly here. Blueprints (rest, shortcuts,
 * actions) are disabled, so any URL not listed returns 404.
 * Each route maps to an actions2 action: 'VERB /api/...': { action: '<area>/<verb>' }.
 */

const routes = {
  // Public
  'GET /api/health': { action: 'health/get' },
  'GET /api/client-config': { action: 'client-config/get' },

  // Authenticated (default policies: isAuthenticated, hasRequiredRole)
  'GET /api/dashboard': { action: 'dashboard/get' },

  // SPA entry points (public)
  'GET /': { action: 'spa/serve-index' },
  'GET /dashboard': { action: 'spa/serve-index' },
};

module.exports.routes = routes;
