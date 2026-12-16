// Mirrors backend/types/domain.ts. Keep both in sync.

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

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'archived';
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: 'todo' | 'in_progress' | 'done';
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
  userPrincipalName: string | null;
  jobTitle: string | null;
  officeLocation: string | null;
}

export interface ClientConfig {
  tenantId: string;
  spaClientId: string;
  apiScope: string;
  apiBaseUrl: string;
}

export interface ListResponse<T> {
  items: T[];
}

export type ApiErrorCode =
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'bad_request'
  | 'upstream_error'
  | 'server_error';

export interface ApiErrorBody {
  error: { code: ApiErrorCode; message: string };
}
