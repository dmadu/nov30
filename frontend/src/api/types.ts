/**
 * API types shared by the SPA.
 *
 * These mirror backend/types/domain.ts. Keep both files in sync: same names,
 * same field names, same types. Type-only declarations, no runtime code.
 */

/** Public client configuration returned by GET /api/client-config. */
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

/** Placeholder project. */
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
