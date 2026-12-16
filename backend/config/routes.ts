/**
 * Every route is explicit. Blueprints are off.
 */
export const routes = {
  // Public
  'GET /api/health': { action: 'health/get' },
  'GET /api/client-config': { action: 'client-config/get' },

  // Protected (default policies: isAuthenticated, hasRequiredRole)
  'GET /api/dashboard': { action: 'dashboard/get' },
  'GET /api/projects': { action: 'projects/list' },
  'GET /api/projects/:id': { action: 'projects/get' },
  'GET /api/tasks': { action: 'tasks/list' },
  'GET /api/tasks/:id': { action: 'tasks/get' },
  'POST /api/copilot/token': { action: 'copilot/token' },

  // SPA
  'GET /': { action: 'spa/serve-index' },
  'GET /dashboard': { action: 'spa/serve-index' },
};
