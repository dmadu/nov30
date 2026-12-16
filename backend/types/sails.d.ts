import type { RequestListener } from 'http';
import type { UserIdentity } from './domain';

/** Action identity (e.g. 'projects/list') -> required roles (any-of). */
export type RoleRequirements = Record<string, string[]>;

export interface CustomConfig {
  port: number;
  nodeEnv: string;
  logLevel: string;
  entra: {
    tenantId: string;
    apiClientId: string;
    apiAudiences: string[];
    clientSecret: string;
    spaClientId: string;
    apiScope: string;
  };
  directLine: {
    secret: string;
    endpoint: string;
  };
  graphBaseUrl: string;
  auth: {
    roleRequirements: RoleRequirements;
  };
}

export interface HelperCall<T> extends PromiseLike<T> {
  tolerate(exit: string, handler?: () => T | null): PromiseLike<T | null>;
}

export interface SailsLog {
  error: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
  debug: (...args: unknown[]) => void;
  verbose: (...args: unknown[]) => void;
}

export interface SailsApp {
  config: { custom: CustomConfig; [key: string]: unknown };
  log: SailsLog;
  helpers: {
    verifyAccessToken: { with(inputs: { token: string }): HelperCall<UserIdentity> };
    [key: string]: unknown;
  };
  hooks: { http: { app: RequestListener }; [key: string]: unknown };
}

declare global {
  // eslint-disable-next-line no-var
  var sails: SailsApp;

  namespace Express {
    interface Request {
      me?: UserIdentity;
      options?: { action?: string; [key: string]: unknown };
    }
    interface Response {
      unauthorized(message?: string): unknown;
      forbidden(message?: string): unknown;
      notFound(message?: string): unknown;
      badGateway(message?: string): unknown;
      serverError(message?: string): unknown;
    }
  }
}

export {};
