/**
 * Minimal Sails typings for this app (globals, req/res, custom responses).
 */
interface SailsLogger {
  error(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  info(...args: unknown[]): void;
  debug(...args: unknown[]): void;
  verbose(...args: unknown[]): void;
  silly(...args: unknown[]): void;
}

interface SailsAdapterConfig {
  adapter?: unknown;
  datastore?: unknown;
  [key: string]: unknown;
}

interface SailsConfig {
  datastores?: Record<string, SailsAdapterConfig>;
  models?: SailsAdapterConfig;
  session?: unknown;
  [key: string]: unknown;
}

interface SailsHttpHook {
  app: import('http').RequestListener;
  server?: import('http').Server;
}

interface SailsHooks {
  http?: SailsHttpHook;
  orm?: unknown;
  session?: unknown;
  [key: string]: unknown;
}

interface SailsApp {
  log: SailsLogger;
  config: SailsConfig;
  hooks: SailsHooks;
  lift(options: Record<string, unknown>, cb: (err?: Error | null) => void): void;
  lower(cb: (err?: Error | null) => void): void;
}

interface SailsRequest {
  method: string;
  path: string;
  headers: Record<string, string | string[] | undefined>;
}

interface SailsResponse {
  status(code: number): SailsResponse;
  json(body: unknown): void;
  unauthorized(message?: string): void;
  forbidden(message?: string): void;
  notFound(message?: string): void;
  badRequest(message?: string): void;
  badGateway(message?: string): void;
  serverError(message?: string): void;
}

declare const sails: SailsApp;

declare module 'sails' {
  const instance: SailsApp & { constructor: new () => SailsApp };
  export = instance;
}
