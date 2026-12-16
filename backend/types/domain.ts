/**
 * Shared backend domain types.
 *
 * These types are mirrored in frontend/src/api/types.ts. Keep both files in
 * sync: same names, same field names, same types.
 *
 * NOTE: backend/types is not part of the tsc emit list. Consumers must use
 * `import type` only.
 */

/**
 * Authenticated caller identity, built from validated Entra access token
 * claims and attached to the request as req.me.
 */
export interface UserIdentity {
  /** Entra object id of the user. */
  oid: string;
  /** Entra tenant id. */
  tid: string;
  /** Display name from the token. */
  name: string;
  /** preferred_username | email | upn. */
  email: string;
  /** Union of the roles and groups claims, deduplicated. */
  roles: string[];
  /** Raw access token. Used for OBO only. Never logged or returned. */
  rawToken: string;
}

/**
 * Public client configuration returned by GET /api/client-config.
 * Contains no secrets.
 */
export interface ClientConfig {
  tenantId: string;
  spaClientId: string;
  apiScope: string;
  apiBaseUrl: string;
}

/** Allowed API error codes. */
export type ApiErrorCode =
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'bad_request'
  | 'upstream_error'
  | 'server_error';

/** Standard API error body. */
export interface ApiErrorBody {
  error: {
    code: ApiErrorCode;
    message: string;
  };
}

/** Lifecycle status of a placeholder project. */
export type ProjectStatus = 'active' | 'archived';

/** Workflow status of a placeholder task. */
export type TaskStatus = 'todo' | 'in_progress' | 'done';

/** Placeholder project (static data from the placeholder-data helper). */
export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  /** ISO 8601 timestamp. */
  updatedAt: string;
}

/** Placeholder task. Belongs to a Project via projectId. */
export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  /** ISO 8601 timestamp, or null when the task has no due date. */
  dueDate: string | null;
}

/** Payload returned by GET /api/dashboard. */
export interface DashboardData {
  user: {
    oid: string;
    name: string;
    email: string;
    roles: string[];
  };
  welcomeName: string;
}
