export interface UserIdentity {
  oid: string;
  tid: string;
  name: string;
  email: string;
  roles: string[];
  /** Used for OBO only. Never logged or returned. */
  rawToken: string;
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

export interface RadConfig {
  categories: Category[];
  newsSources: NewsSource[];
  tools: Tool[];
  knowledgeBase: KnowledgeBaseEntry[];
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

export interface DashboardData {
  user: { oid: string; name: string; email: string; roles: string[] };
  welcomeName: string;
}

export interface DirectLineTokenResponse {
  token: string;
  conversationId?: string;
  expiresIn: number;
}

export interface GraphProfile {
  id: string;
  displayName: string;
  mail: string | null;
  userPrincipalName: string;
  jobTitle: string | null;
  officeLocation: string | null;
}

export interface ClientConfig {
  tenantId: string;
  spaClientId: string;
  apiScope: string;
  apiBaseUrl: string;
}

export interface ErrorBody {
  error: { code: string; message: string };
}
