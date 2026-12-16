/**
 * Domain types shared across the RAD backend.
 *
 * There is no database or ORM. Static data comes from sails.config
 * (config/rad.ts, read only via sails.helpers.radConfig()) and from the
 * placeholder-data helper. These types are mirrored in
 * frontend/src/api/types.ts where the frontend needs them.
 */

/** Signed-in user, built from validated Entra access token claims (req.me). */
export interface UserIdentity {
  oid: string;
  tid: string;
  name: string;
  /** preferred_username | email | upn */
  email: string;
  /** Union of the roles and groups claims, deduplicated. */
  roles: string[];
  /** Raw access token. Used for OBO only; never logged or returned. */
  rawToken: string;
}

export type ProjectStatus = 'active' | 'archived';

/** Placeholder project, static from the placeholder-data helper. */
export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  /** ISO 8601 timestamp. */
  updatedAt: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'done';

/** Placeholder task, belongs to a Project. */
export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  /** ISO 8601 date or null. */
  dueDate: string | null;
}

export interface DashboardData {
  user: {
    oid: string;
    name: string;
    email: string;
    roles: string[];
  };
  welcomeName: string;
}

export interface DirectLineTokenResponse {
  token: string;
  conversationId?: string;
  /** Seconds until the token expires. */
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

/* ------------------------------------------------------------------ */
/* RAD configuration (sails.config.rad, maintained in config/rad.ts)   */
/* ------------------------------------------------------------------ */

/** A category; has many NewsSource, Tool and KnowledgeBaseEntry items. */
export interface Category {
  id: string;
  name: string;
  description: string;
}

/** A news source; belongs to a Category via categoryId. */
export interface NewsSource {
  id: string;
  name: string;
  url: string;
  categoryId: string;
}

/** A tool; belongs to a Category via categoryId. */
export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  categoryId: string;
}

/** A knowledge base entry; belongs to a Category via categoryId. */
export interface KnowledgeBaseEntry {
  id: string;
  title: string;
  summary: string;
  url: string;
  categoryId: string;
}

/** The complete RAD configuration exposed as sails.config.rad. */
export interface RadConfig {
  categories: Category[];
  newsSources: NewsSource[];
  tools: Tool[];
  knowledgeBase: KnowledgeBaseEntry[];
}
