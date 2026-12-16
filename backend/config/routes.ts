/**
 * Route mappings (sails.config.routes)
 *
 * Every API route is declared explicitly and maps to an actions2 action.
 * Blueprints are disabled, so unlisted URLs return 404.
 */

module.exports.routes = {
  'GET /api/health': { action: 'health/get' },
  'GET /api/client-config': { action: 'client-config/get' },
};
