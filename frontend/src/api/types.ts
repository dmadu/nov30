/**
 * Shared API types for the RAD SPA.
 *
 * Mirrors backend/types/domain.ts and backend/lib/error-response.ts.
 * Keep these in sync with the backend when either side changes.
 */

/** Error codes used in every API error body (see docs/ARCHITECTURE.md). */
export type ApiErrorCode =
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'bad_request'
  | 'upstream_error'
  | 'server_error';

export const API_ERROR_CODES: readonly ApiErrorCode[] = [
  'unauthorized',
  'forbidden',
  'not_found',
  'bad_request',
  'upstream_error',
  'server_error',
];

/** Shape of every non-2xx response body returned by the RAD API. */
export interface ApiErrorBody {
  error: {
    code: ApiErrorCode;
    message: string;
  };
}

/** List responses are always wrapped as {items: [...]}. */
export interface ListResponse<T> {
  items: T[];
}

/** Public client configuration served by GET /api/client-config. */
export interface ClientConfig {
  tenantId: string;
  spaClientId: string;
  apiScope: string;
  apiBaseUrl: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  categoryId: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  categoryId: string;
}

export interface KnowledgeBaseEntry {
  id: string;
  title: string;
  summary: string;
  url: string;
  categoryId: string;
}

export type ProjectStatus = 'active' | 'archived';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  updatedAt: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  dueDate: string | null;
}

export interface DashboardUser {
  oid: string;
  name: string;
  email: string;
  roles: string[];
}

export interface DashboardData {
  user: DashboardUser;
  welcomeName: string;
}

export interface DirectLineTokenResponse {
  token: string;
  conversationId?: string;
  expiresIn: number;
}

export interface GraphProfile {
  id: string;
  displayName: string | null;
  mail: string | null;
  userPrincipalName: string;
  jobTitle: string | null;
  officeLocation: string | null;
}
